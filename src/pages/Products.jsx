import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';

const Products = () => {
  const [apiData, setApiData] = useState([]);
  const fetchData = async ()=>{
    const {data} = await axios("https://fakestoreapi.com/products");
    setApiData(data)
    // console.log(data);
  };

  useEffect(()=> {
    fetchData();
  },[])
  return (
    <div className='grid grid-cols-4 gap-5'>
      {apiData.map((item,index) => (
        <Link to={`/product/${item.id}`}>
        <div key={index} className='border-2 p-2'>
          <img src={item.image} alt="" className='aspect-square'/>
          <p>₹{item.price}</p>
          <p>⭐{item.rating.rate}</p>
          <p className='line-clamp-1'>{item.title}</p>
          
        </div>
        </Link>
      ))}
    </div>
  )
}

export default Products