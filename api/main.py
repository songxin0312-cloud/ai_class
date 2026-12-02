from fastapi import FastAPI
from rf_new import router as rf_router
from fasttext_new import router as fasttext_router

# 创建唯一的 FastAPI 实例
app = FastAPI()

# 注册路由
app.include_router(
    rf_router,
    prefix="/rf",
    tags=["随机森林"]
)

app.include_router(
    fasttext_router,
    prefix="/fasttext",
    tags=["FastText"]
)