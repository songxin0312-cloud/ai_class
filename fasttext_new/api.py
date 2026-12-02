from pydantic import BaseModel
from .model_pre_fn import pre_fn
from fastapi.responses import JSONResponse
from fastapi import APIRouter

router = APIRouter()
class Req(BaseModel):
    text: str
    type: str

@router.post("/pre",response_model=str)
def predict_api(data: Req):
    res =  pre_fn(data.text, type='word')
    return JSONResponse(content={"result": res}, status_code=200)

