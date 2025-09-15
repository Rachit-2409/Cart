import React from 'react'
import './Dashboard.css'
const Dashboard = () => {
  return (
  <div className='container'>
    <form>
      <div className='input-element'>
        <label htmlFor="title">Title : </label>
        <input type="text"  name='title' id='title'/>
      </div>
        <div className='input-element'>
        <label htmlFor="id">ID : </label>
        <input type="number"  name='id' id='id'/>
      </div>
        <div className='input-element'>
        <label htmlFor="price">Price : </label>
        <input type="number"  name='price' id='price'/>
      </div>
      <div className='input-element'>
        <label htmlFor="description">description : </label>
        <input type="text"  name='description' id='description'/>
      </div>
      <div className='input-element'>
        <label htmlFor="category">category : </label>
        <input type="text"  name='category' id='category'/>
      </div>
      <div className='input-element'>
        <label htmlFor="image">image : </label>
        <input type="text"  name='image' id='image'/>
      </div>
      <button>Submit</button>
    </form>
    </div>
  )
}

export default Dashboard