from pydantic import BaseModel, Field


class Limits(BaseModel):
    ttl: int = Field(default=60, ge=5, le=240)
    capacity: int = Field(default=10, ge=1, le=50)
    memory: int = Field(default=128, ge=128, le=512)
    cpu: int = Field(default=25, ge=10, le=100)
