import React from 'react'
import loader from '../assets/loader.gif'

function Loader() {
  return (
    <>
      <div className='loader_div'>
      <img src={loader} alt='loader' className='loader'/>
      </div>
    </>
  )
}

export default Loader
