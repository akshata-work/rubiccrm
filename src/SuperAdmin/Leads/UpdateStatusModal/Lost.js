import React from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { FunUpdateAPI } from './FunUpdateAPI';

function Lost({props}) {
     //FormData
                 const [formData,setFormData] = useState({
                   remark: '',
                 })
             
                 // OnChange
                 const handleChange = (e) =>
                 {
                    const {name,value} = e.target
                    const newData = {...formData}
                   
                    newData[name] = value;
                    setFormData(newData) 
             
                     
                 }
                 // End of OnChange
             
                 //On Submit
                 const handleSubmit = (e) =>
                 {
                    e.preventDefault()
                    //Call the API common one
                    const res_data = FunUpdateAPI() //pass body
                    setFormData({
                       remark: '',
                    })
            
                    props.onHide()
                 }
             
             
                 //Close
                 const close_fun = () => 
                 {
                     setFormData({
                        remark: '',
                     })
             
                     props.onHide()
                 }
  return (
    <>
    <Modal.Header className='d-flex justify-content-between align-items-center'>
        <p className={styles.timeline_modal_title}>
            Update Lead
             </p>
 
             <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
           
       </Modal.Header>
       <Modal.Body>
        {/* Remark */}
       <Form.Group className={styles.add_form_grp}>
             <Form.Label className={styles.add_form_label}>
             Remark(Optional)
             </Form.Label>
             <Form.Control as='textarea'
                           rows={3}
                           name='remark'
                           placeholder='Enter remark'
                           className={`${styles.add_form_input} h-auto`}
                           value={formData.remark}
                           onChange={(e)=> handleChange(e)}/>
           </Form.Group>

         <div className={styles.add_btn_main_div}>
         <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
            Save
         </button>
 
         <button className={styles.close_btn} onClick={()=>close_fun()}>
            Cancel
         </button>
         </div>
       </Modal.Body>
 </>
  )
}

export default Lost
