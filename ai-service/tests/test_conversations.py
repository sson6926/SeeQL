from fastapi.testclient import TestClient

from app.main import create_app


def test_owner_isolation_and_public_problem(settings, backend):
    with TestClient(create_app(settings, backend=backend)) as client:
        assert client.get("/api/conversations").status_code == 401
        assert (
            client.get(
                "/api/conversations", headers={"Authorization": "Bearer invalid"}
            ).status_code
            == 401
        )
        alice, bob = {"Authorization": "Bearer alice"}, {"Authorization": "Bearer bob"}
        assert (
            client.post(
                "/api/conversations", headers=alice, json={"problem_id": "missing"}
            ).status_code
            == 404
        )
        response = client.post(
            "/api/conversations",
            headers=alice,
            json={"problem_id": "real-backend-slug"},
        )
        assert response.status_code == 201  # does not require a fixture
        cid = response.json()["id"]
        assert response.json()["user_id"] == "alice"
        assert client.get("/api/conversations", headers=bob).json() == []
        assert client.get(f"/api/conversations/{cid}", headers=bob).status_code == 404
        assert (
            client.delete(f"/api/conversations/{cid}", headers=bob).status_code == 404
        )
        assert (
            client.post(
                "/api/chat/stream",
                headers=bob,
                json={
                    "conversation_id": cid,
                    "problem_id": "real-backend-slug",
                    "message": "hi",
                },
            ).status_code
            == 404
        )
        assert client.get(f"/api/conversations/{cid}", headers=alice).status_code == 200
        assert (
            client.post(
                "/api/conversations",
                headers=bob,
                json={"problem_id": "x", "user_id": "alice"},
            ).status_code
            == 422
        )


def test_no_fixtures_required_when_mock_tools_disabled(settings, backend):
    settings.enable_mock_tools = False
    settings.fixtures_path = "does-not-exist.json"
    with TestClient(
        create_app(settings, backend=backend), headers={"Authorization": "Bearer alice"}
    ) as client:
        assert client.get("/api/problems").json() == []
        assert (
            client.post(
                "/api/conversations", json={"problem_id": "public-slug"}
            ).status_code
            == 201
        )


def test_context_limit_releases_turn(settings, backend):
    settings.max_context_chars = 4000
    with TestClient(
        create_app(settings, backend=backend), headers={"Authorization": "Bearer alice"}
    ) as client:
        cid = client.post("/api/conversations", json={"problem_id": "x"}).json()["id"]
        assert (
            client.post(
                "/api/chat/stream",
                json={"conversation_id": cid, "problem_id": "x", "message": "x" * 6000},
            ).status_code
            == 413
        )
        turn = client.get("/api/conversations/" + cid).json()["turns"][0]
        assert turn["status"] == "error" and turn["error_code"] == "context_limit"
        assert client.delete("/api/conversations/" + cid).status_code == 204
