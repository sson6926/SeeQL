"""Fake identities for the disposable load test network only."""
from fastapi import FastAPI, Header

app = FastAPI()


@app.get("/api/users/me")
def me(authorization: str = Header()):
    uid = int(authorization.removeprefix("Bearer "))
    return {"data": {"id": uid, "name": f"load-{uid}", "roles": ["ADMIN" if uid == 0 else "USER"]}}
