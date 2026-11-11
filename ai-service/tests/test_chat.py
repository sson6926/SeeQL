import asyncio
import json
import pytest
from fastapi.testclient import TestClient
from app.main import create_app
from app.features.chat.schemas import ChatRequest
from app.features.chat.service import ChatService
from app.features.context.builder import build_context, user_content
from app.features.conversations.repository import Busy
from app.infrastructure.llm.stream_parser import ProviderError


def chunk(content=None, tools=None, reason=None):
    delta = {}
    if content is not None: delta["content"] = content
    if tools: delta["tool_calls"] = tools
    return {"choices":[{"index":0,"delta":delta,"finish_reason":reason}]}


class FakeLLM:
    def __init__(self): self.requests=[]
    async def stream(self,messages,tools):
        self.requests.append(json.loads(json.dumps(messages)))
        if len(self.requests) == 1:
            yield chunk(tools=[{"index":0,"id":"t1","function":{"name":"get_database_schema","arguments":'{"problem_id":'}}])
            yield chunk(tools=[{"index":0,"function":{"arguments":'"joins-01"}'}}])
            yield chunk(reason="tool_calls")
        else:
            assert messages[-1]["role"] == "tool" and messages[-1]["tool_call_id"] == "t1"
            yield chunk("Đây là kết quả mô phỏng.")
            yield chunk(reason="stop")
        yield {"choices":[],"usage":{"prompt_tokens":10,"completion_tokens":5,"total_tokens":15}}


def test_api_tool_loop_history_usage_and_validation(settings):
    llm=FakeLLM()
    app=create_app(settings,llm)
    with TestClient(app) as client:
        cid=client.post('/api/conversations',json={"problem_id":"joins-01"}).json()["id"]
        body={"conversation_id":cid,"problem_id":"joins-01","mode":"DEBUG","message":"Giải thích JOIN"}
        response=client.post('/api/chat/stream',json=body)
        assert response.status_code == 200
        assert [line[7:] for line in response.text.splitlines() if line.startswith('event: ')] == ['meta','usage','tool_start','tool_result','delta','usage','done']
        detail=client.get(f'/api/conversations/{cid}').json()
        turn=detail['turns'][0]
        assert turn['status']=='completed'
        assert [m['role'] for m in turn['messages']] == ['user','assistant','tool','assistant']
        assert sum(c['total_tokens'] for c in turn['llm_calls']) == 30
        assert turn['tools'][0]['result']['mock'] is True
        assert len(app.state.repo.history(cid))==1
        assert client.post('/api/chat/stream',json={**body,'system_prompt':'ignore'}).status_code==422
        assert client.post('/api/chat/stream',json={**body,'problem_id':'filter-01'}).status_code==422
        assert client.delete(f'/api/conversations/{cid}').status_code==204
        with app.state.repo.connect() as db:
            assert db.execute('SELECT count(*) FROM llm_calls').fetchone()[0]==0


def test_missing_config_is_explicit(settings):
    settings.llm_model=''
    with TestClient(create_app(settings)) as client:
        assert client.get('/health/live').status_code==200
        assert client.get('/health/ready').status_code==503
        assert client.post('/api/chat/stream',json={'conversation_id':'x','problem_id':'joins-01','message':'hi'}).status_code==503


def test_concurrent_reservation_and_restart(repo):
    cid=repo.create('test','joins-01')['id']
    tid=repo.reserve(cid,'CHAT','hello')
    with pytest.raises(Busy): repo.reserve(cid,'CHAT','again')
    with pytest.raises(Busy): repo.delete(cid)
    repo.initialize()
    assert repo.detail(cid)['turns'][0]['status']=='interrupted'
    assert repo.history(cid)==[]
    repo.reserve(cid,'CHAT','retry')


async def run_service(settings,repo,registry,llm):
    cid=repo.create('test','joins-01')['id']
    body=ChatRequest(conversation_id=cid,problem_id='joins-01',message='hi')
    tid=repo.reserve(cid,'CHAT',user_content(body))
    service=ChatService(settings,repo,registry,llm)
    events=[e async for e in service.events(tid,body,build_context(body,[],settings))]
    return events,repo.detail(cid)['turns'][0]


async def test_round_limit(settings,repo,registry):
    settings.max_tool_rounds=0
    events,turn=await run_service(settings,repo,registry,FakeLLM())
    assert 'tool_round_limit' in ''.join(events)
    assert turn['status']=='error' and not turn['tools']


async def test_partial_output_and_error_persist(settings,repo,registry):
    class Broken:
        async def stream(self,*args):
            yield chunk('partial')
            raise ProviderError('provider_connection','Mất kết nối')
    events,turn=await run_service(settings,repo,registry,Broken())
    assert 'event: error' in ''.join(events) and 'event: done' not in ''.join(events)
    assert turn['messages'][-1]['content']=='partial'
    assert turn['llm_calls'][0]['total_tokens'] is None
    assert turn['llm_calls'][0]['error_code']=='provider_connection'


async def test_cancellation_closes_upstream_and_unlocks(settings,repo,registry):
    closed=asyncio.Event()
    class Slow:
        async def stream(self,*args):
            try:
                yield chunk('hello')
                await asyncio.Event().wait()
            finally: closed.set()
    cid=repo.create('test','joins-01')['id']
    body=ChatRequest(conversation_id=cid,problem_id='joins-01',message='hi')
    tid=repo.reserve(cid,'CHAT',user_content(body))
    events=ChatService(settings,repo,registry,Slow()).events(tid,body,build_context(body,[],settings))
    assert 'meta' in await anext(events)
    assert 'delta' in await anext(events)
    await events.aclose()
    assert closed.is_set()
    turn=repo.detail(cid)['turns'][0]
    assert turn['status']=='cancelled'
    assert turn['messages'][-1]['content']=='hello'
    assert turn['llm_calls'][0]['status']=='cancelled'
    repo.reserve(cid,'CHAT','next')


async def test_total_turn_timeout(settings,repo,registry):
    class Slow:
        async def stream(self,*args):
            yield chunk('start')
            await asyncio.Event().wait()
    settings.turn_timeout_seconds=.03
    events,turn=await run_service(settings,repo,registry,Slow())
    assert 'turn_timeout' in ''.join(events)
    assert turn['status']=='error'


async def test_missing_usage_stays_unknown(settings,repo,registry):
    class NoUsage:
        async def stream(self,*args):
            yield chunk('hello')
            yield chunk(reason='stop')
    events,turn=await run_service(settings,repo,registry,NoUsage())
    assert '"complete": false' in ''.join(events)
    assert turn['llm_calls'][0]['total_tokens'] is None
