from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Inventory API is running"}

@app.get("/hello/{name}")
def greet(name: str):
    return {"hello": name}

@app.get("/search")
def search(term: str = ""):
    return {"you searched for": term}

@app.get("/items/{num}")
def count(num: int):
    return {"you entered number": num}