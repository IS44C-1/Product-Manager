import {useEffect, useState} from "react";

const API = "http://127.0.0.1:8000";

function ProductRow({product, onDelete, onEdit}){
  return(
    <li>
      {product.name} | UGX {product.price} | Qty: {product.quantity}{" "}
      <button onClick={() => {
        onEdit(product.id);
        <form onEdit={handleEdit}>
          <input placeholder="Name" value={name} type="number" onChange={e => setName(e.target.value)} required/>
          <input placeholder="Price" value={price} type="number" onChange={e => setPrice(e.target.value)} required/>
          <input placeholder="Quantity" value={quantity} type="number" onChange={e => setQuantity(e.target.value)} required/>
        </form>
      }}>Edit</button>
      <button onClick={() => onDelete(product.id)}>Delete</button>
    </li>
  );
}

export default function App(){
  const[products, setProducts]= useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null); 
  const[name, setName] = useState("");
  const[price, setPrice] = useState("");
  const[quantity, setQuantity] = useState("");

async function loadProducts(){
  try{
    const res = await fetch(`${API}/products`);
    if(!res.ok) throw new Error("Couldn't load products");
    setProducts(await res.json());
  }catch(err){
    setError(err.message);
  }finally{
    setLoading(false);
  }
}

useEffect(()=>{
  loadProducts();
},[]);

async function handleSubmit(e){
  e.preventDefault();
  await fetch(`${API}/products`, {
    method: "POST",
    headers:{"Content-Type": "application/json"},
    body: JSON.stringify({name, price: Number(price), quantity: Number(quantity)}),
  });
  setName("");
  setPrice("");
  setQuantity("");
  loadProducts();
}

async function handleDelete(id){
  await fetch(`${API}/products/${id}`,{method:"DELETE"});
  loadProducts();
}

async function handleEdit(id){
  await fetch(`${API}/products/${id}`,{method:"PUT"});
  loadProducts();
}

if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;

return(
  <div>
    <h1>Products</h1>
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} type="number" onChange={e => setName(e.target.value)} required/>
      <input placeholder="Price" value={price} type="number" onChange={e => setPrice(e.target.value)} required/>
      <input placeholder="Quantity" value={quantity} type="number" onChange={e => setQuantity(e.target.value)} required/>
      <button type="submit">Add</button>
    </form>
    <ul>
      {products.map(p=>(
        <ProductRow key={p.id} product={p} onDelete={handleDelete} onEdit={handleEdit}/>
      ))}
    </ul>
  </div>
);

}