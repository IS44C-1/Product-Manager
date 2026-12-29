from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, Session, create_engine, select

class ProductBase(SQLModel):
    name: str
    price: int
    quantity: int = 0

class Product(ProductBase, table=True): #inherits from ProductBase but creates its own id
    id: int | None = Field(default=None, primary_key =True)

class ProductCreate(ProductBase):
    pass

engine =create_engine("sqlite:///databse.db", connect_args={"check_same_thread": False})
SQLModel.metadata.create_all(engine) #creates table if missing

def get_session():
    with Session(engine)as session:
        yield session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/products", response_model=list[Product])
def list_products(session: Session = Depends(get_session)):
    return session.exec(select(Product)).all()


@app.post("/products", response_model=Product, status_code=201)
def create_product(data: ProductCreate, session: Session=Depends(get_session)):
    product = Product.model_validate(data)
    session.add(product)
    session.commit()
    session.refresh(product)
    return product

@app.put("/products/{product_id}", response_model=Product)
def update_product(product_id: int, data:ProductCreate, session: Session=Depends(get_session)):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not Found")
    product.name = data.name
    product.price = data.price
    product.quantity = data.quantity

    session.add(product)
    session.commit()
    session.refresh(product)
    return product

@app.delete("/products/{product_id}")
def delete_product(product_id: int, session: Session = Depends(get_session)):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not Found")
    session.delete(product)
    session.commit()
    return {"ok": True}