from fastapi import APIRouter
from starlette.responses import JSONResponse
from pydantic import BaseModel, Field
from .model_pre_fn import get_model_pre
router = APIRouter()

class UserInput(BaseModel):
    text: str = Field(min_length=2)


@router.post("/pre", response_model=str)
def predict_api(data: UserInput):
    res = get_model_pre(data.text)
    return JSONResponse(content={"result": res}, status_code=200)

