import { useState, useEffect } from 'react'


export default function Card() {
    const [products, setProducts] = useState([]);
    const [expandedId, setExpandedId] = useState(null);

    
    useEffect(() => {
        fetch('https://dummyjson.com/products')
        .then(cevap => {
            if (!cevap.ok) throw new Error('Fetch başarısız: ' + cevap.status);
            return cevap.json();
        })
        .then(veri => setProducts(veri.products))
        .catch(err => console.error('Hata:', err));

    }, []);


    const handleToggle = (id) => {
        if (expandedId === id) {
            setExpandedId(null); 
        } else {
            setExpandedId(id);
        }
    };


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
                    <p className='description'> description : {product.description}</p> 
                    

                    {expandedId === product.id && (
                            <div className='extra-details'>
                                <p> category : {product.category}</p>  
                                <p className='price'> price : {product.price}</p>   
                                <p> stock : {product.stock}</p>
                            </div>
                        )
                    }
                    
                    <button 
                        className="button-34" 
                        onClick={() => handleToggle(product.id)}
                    >
                        {expandedId === product.id ? 'Show Less' : 'More'}
                    </button>
                     
                </div>
                             
            </div>
        ))}
    </div>
  )
}
