function ProductRow({product}){
  return <li>{product.name} (UGX {product.price})</li>;
}

export default function App(){
  const products = [
    {id: 1, name:"Panadol", price:2000},
    {id: 2, name:"Paracetamol", price:2500},
    {id: 3, name:"Hedex", price:3000}
  ]
  return(
    <ul>
      {products.map(p => <ProductRow key={p.id} product={p}/>)}
    </ul>
  );
}
