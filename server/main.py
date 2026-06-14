import mimetypes
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

mimetypes.add_type("application/javascript", ".js", strict=True)

app = FastAPI()

app.mount("/", StaticFiles(directory="../app/static", html=True), name="static")