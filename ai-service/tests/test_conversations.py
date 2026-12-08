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
        client.post(
            "/admin/models",
            headers={"Authorization": "Bearer admin"},
            json={
                "name": "Test Model",
                "model_id": "test-model",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-test",
                "is_default": True,
            },
        )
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


def test_conversation_creation_uses_backend_without_demo_catalog(settings, backend):
    with TestClient(
        create_app(settings, backend=backend), headers={"Authorization": "Bearer alice"}
    ) as client:
        assert client.get("/api/problems").status_code == 404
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
        client.post(
            "/admin/models",
            headers={"Authorization": "Bearer admin"},
            json={
                "name": "Test Model",
                "model_id": "test-model",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-test",
                "is_default": True,
            },
        )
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


def test_filter_conversations_by_problem_and_rename(settings, backend):
    alice, bob = {"Authorization": "Bearer alice"}, {"Authorization": "Bearer bob"}
    with TestClient(create_app(settings, backend=backend)) as client:
        c1 = client.post(
            "/api/conversations",
            headers=alice,
            json={"problem_id": "joins-01", "title": "First"},
        ).json()["id"]
        c2 = client.post(
            "/api/conversations",
            headers=alice,
            json={"problem_id": "filter-01", "title": "Second"},
        ).json()["id"]

        all_items = client.get("/api/conversations", headers=alice).json()
        assert {item["id"] for item in all_items} == {c1, c2}

        filtered = client.get(
            "/api/conversations", params={"problem_id": "joins-01"}, headers=alice
        ).json()
        assert [item["id"] for item in filtered] == [c1]

        renamed = client.patch(
            f"/api/conversations/{c1}",
            headers=alice,
            json={"title": "Renamed Title"},
        )
        assert renamed.status_code == 200
        assert renamed.json()["title"] == "Renamed Title"
        assert client.get(f"/api/conversations/{c1}", headers=alice).json()["title"] == "Renamed Title"

        assert (
            client.patch(
                f"/api/conversations/{c1}",
                headers=bob,
                json={"title": "Hacked"},
            ).status_code
            == 404
        )
        assert (
            client.patch(
                f"/api/conversations/{c1}",
                headers=alice,
                json={"title": ""},
            ).status_code
            == 422
        )
        assert (
            client.patch(
                f"/api/conversations/{c1}",
                headers=alice,
                json={"title": "Ok", "extra": 1},
            ).status_code
            == 422
        )
