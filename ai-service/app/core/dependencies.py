from fastapi import Request


def get_backend(request: Request):
    return request.app.state.backend


def get_conversations(request: Request):
    return request.app.state.conversations


def get_chat(request: Request):
    return request.app.state.chat


def get_settings(request: Request):
    return request.app.state.settings


def get_models(request: Request):
    return request.app.state.models


def get_diagnose(request: Request):
    return request.app.state.diagnose


def get_recommendations(request: Request):
    return request.app.state.recommendations


def get_rec_trainer(request: Request):
    return request.app.state.rec_trainer