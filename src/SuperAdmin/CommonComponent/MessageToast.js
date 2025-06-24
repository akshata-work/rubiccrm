import React from 'react'
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import { FaRegCircleCheck } from "react-icons/fa6";
import { MdOutlineErrorOutline } from "react-icons/md";

function MessageToast({setShow,show,api_msg,color}) {
  return (
    <div className="message_toast">
    <ToastContainer position="top-end">
      <Toast onClose={() => setShow(false)} show={show} 
             delay={3000} autohide
             style={{borderLeftColor: color}}>
         
          <Toast.Body>
            {
              color === 'green' ? 
              <FaRegCircleCheck className='message_toast_icon' style={{color: color}}/> :
              <MdOutlineErrorOutline className='message_toast_icon' style={{color: color}}/> //Error
            }
            
            <>{api_msg}</>
          </Toast.Body>
        </Toast>
        </ToastContainer>
    </div>
    
  )
}

export default MessageToast
