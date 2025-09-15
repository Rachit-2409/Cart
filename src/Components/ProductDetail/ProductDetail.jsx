import React, { useEffect, useState } from 'react'
import './ProductDetail.css'
import { singleProduct } from '../../API/Api';
import { useNavigation, useParams } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
const ProductDetail = () => {
    const navigation = useNavigation();
    const { ids } = useParams()
    const [ProductDetail, setProductDetail] = useState([]);
    useEffect(
        () => {
            const fetchData = async (id) => {
                const response = await singleProduct(ids);
                setProductDetail(response)
            }
            fetchData()
        }, []
    )
    console.log(ProductDetail)
    const { id, description, title, image, category, price } = ProductDetail;


    if (navigation.state === "loading") { return <h1>Loading</h1> }
    return (

        <div className='product-info container' key={id}>
            <div className='left'>
                <img src={image} alt="" />
            </div>
            <div className='right'>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>Category : {category}</p>
                <p>Price : ${price}</p>
                <div>
                    <button>Proceed To Cart</button>
                  <NavLink to='/'><button style={{marginLeft : '10px'}}>Explore More</button></NavLink>  
                </div>

            </div>
        </div>
    )
}

export default ProductDetail