"""Opt-in live-provider smoke test. Start AI Service first; uses its .env settings.
This sends public demo data to the configured real LLM and may incur charges.
"""
import argparse
import asyncio
import json
import sys
import httpx


async def main(base):
    async with httpx.AsyncClient(base_url=base, timeout=240, trust_env=False) as client:
        ready = await client.get('/health/ready')
        ready.raise_for_status()
        conv = await client.post('/api/conversations',json={'problem_id':'joins-01','title':'Live provider smoke'})
        conv.raise_for_status()
        cid = conv.json()['id']
        print('Conversation:', cid)
        body = {'conversation_id':cid,'problem_id':'joins-01','mode':'CHAT',
                'message':'Hãy gọi get_database_schema cho bài hiện tại, sau đó giải thích ngắn quan hệ giữa các bảng. Nhắc rõ đây là mock.'}
        events=[]
        async with client.stream('POST','/api/chat/stream',json=body) as response:
            response.raise_for_status()
            async for line in response.aiter_lines():
                if line.startswith('event: '):
                    events.append(line[7:])
                    print(line)
                elif line.startswith('data: '):
                    value=json.loads(line[6:])
                    if 'content' in value: print(value['content'],end='',flush=True)
                    if 'code' in value: print(value)
        print()
        if 'done' not in events or 'error' in events:
            raise SystemExit('FAIL: stream did not complete')
        if 'tool_result' not in events:
            raise SystemExit('FAIL: model did not call a tool; check model support / retry with a clearer prompt')
        detail=(await client.get(f'/api/conversations/{cid}')).json()
        turn=detail['turns'][-1]
        print('PASS:',turn['status'],len(turn['llm_calls']),'LLM calls,',len(turn['tools']),'tools')


if __name__=='__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    parser=argparse.ArgumentParser()
    parser.add_argument('--base-url',default='http://127.0.0.1:8000')
    asyncio.run(main(parser.parse_args().base_url))
