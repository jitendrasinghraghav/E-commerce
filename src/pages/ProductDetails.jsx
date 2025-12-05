import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios';

const ProductDetails = () => {


    const params = useParams();

    const [apiData, setApiData] = useState([]);
    const fetchData = async () => {
        const { data } = await axios(`https://fakestoreapi.com/products/${params.id}`);
        setApiData(data)
        console.log(data);
    };

    useEffect(() => {
        fetchData();
    }, [])


    return (
        <div className='font-bold'>
            <h1>ProductDetails : {params.id}</h1>
            <div className='border-2 p-2 w-52'>
                <img src={apiData.image} alt="" />
                <p>₹{apiData.price}</p>
                <p>⭐{apiData?.rating?.rate}</p>
                <p className='line-clamp-1'>{apiData.title}</p>
            </div>

        </div>
    )
}

export default ProductDetails