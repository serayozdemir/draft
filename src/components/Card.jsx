import { useState, useEffect } from 'react'
import aluminyum from "../images/aluminyum.png";


export default function Card() {
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
        fetch('https://dummyjson.com/products')
        .then(cevap => {
            if (!cevap.ok) throw new Error('Fetch başarısız: ' + cevap.status);
            return cevap.json();
        })
        .then(veri => setProducts(veri.products))
        .catch(err => console.error('Hata:', err));

    }, []);




  return (
    <div className='card-container'>
        {products.map(product => (
            <div className="card" key={product.id}>
                <div className="card-photo">
                    <img 
                        src={`https://picsum.photos/seed/${product.id}/200/200`} 
                        alt={product.title} 
                    />
                </div>
                <div className="card-info">
                    <h3>{product.title}</h3>
                    <p> description : {product.description}</p> 
                    <p> category : {product.category}</p>  
                    <p className='price'> price : {product.price}</p>   
                    <p> stock : {product.stock}</p> 
                </div>
                             
            </div>
        ))}
    </div>
  )
}
