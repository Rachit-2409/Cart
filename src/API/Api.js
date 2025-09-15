import axios from 'axios'
const api = axios.create({
    baseURL : 'https://fakestoreapi.com/'
})

const getProduct = async () =>{
    const response = await api.get('products');
    return response.data
}
export default getProduct;

export const singleProduct = async (id)=>{
    const response = await api.get(`products/${id}`);
    return response.data
}

