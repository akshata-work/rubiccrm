import React from 'react'


//Icon
import { FaArrowUpLong } from "react-icons/fa6";
function Scrolltop() {
    const ScrollToTop = () =>
    {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  return (
    <>
       <div className='footer_take_top_icon_div' onClick={()=>ScrollToTop()}>
                <FaArrowUpLong />
        </div>
    </>
  )
}

export default Scrolltop
