import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar';
import aluminyum from "../images/aluminyum.png";


export default function Products() {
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
    <div className='products-page'>
        <Navbar/>
        <div className='card-group'>
            {products.map(product => (
                <div className="card" key={product.id}>
                    <div className="card-photo"><img src={aluminyum}></img> </div>
                    <div className="card-info">
                        <h3>{product.title}</h3>
                        <p>{product.description}</p> 
                        <p>{product.category}</p>  
                        <p>{product.price}</p>   
                        <p>{product.stock}</p> 
                    </div>
                                 
                </div>
            ))}

        </div>
    </div>
  )
}
