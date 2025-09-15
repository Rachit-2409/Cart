import React, { useEffect} from 'react'
import getProduct from '../../API/Api'
import { useNavigation } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import './cart.css'
const Cart = ({Products, setProducts}) => {
    const navigation = useNavigation();
    if (navigation.state === "loading") { return <p>Loading</p> }
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getProduct();
                setProducts(response)
            }
            catch (err) {
                console.log(err)
            }

        }
        fetchData()
    }, [])
    console.log(Products)
    return (
        <>
            <div className='product-container container'>
                {Products?.map((product) => {
                  
                    const { id, title, description, image, price } = product
                    const turncate = (des,limit) => description.length > limit ?  description.substring(0,limit) + "..." : description ; 
                    return <div className='product-block' key={id} >
                        <div className='image-block'>
                        <img src={image} alt="" />
                        </div>
                        <h3>{title}</h3>
                        <p>{turncate(description, 150) }</p>
                        
                        <p className='price'>$ {price}</p>
                        <NavLink to={`/product/${id}`}><button>Buy Now</button></NavLink>
                    </div>
                })}
            </div>

        </>

    )
}

export default Cart