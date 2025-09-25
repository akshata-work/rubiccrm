import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';

function AddParent(props) {
     //FormData
             const [formData,setFormData] = useState({
                parent_name: ''
             })
         
             const [errors,setErrors] = useState({})
         
         
             // OnChange
             const handleChange = (e) =>
             {
                const {name,value} = e.target
                const newData = {...formData}
                newData[name] = value;
                        setFormData(newData) 
         
                 //Clearing errors
                 if(!!errors[name])
                 {
                     setErrors({
                         ...errors,
                         [name]: ''
                     })
                 }
             }
             // End of OnChange
         
             //On Submit
             const handleSubmit = (e) =>
             {
                e.preventDefault()
                const formerrors = validate()
                if(Object.keys(formerrors).length > 0)
                {
                 setErrors(formerrors)
                }
                else
                {
                 setFormData({
                    parent_name: ''
                 })
         
                 props.onHide()
                }
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                    parent_name,
                 } = {...formData}
         
                 const newErrors = {}
         
                 if(parent_name === '') {newErrors.parent_name = 'Please select the parent name'}
        
                 return newErrors
         
             }
         
             //Close
             const close_fun = () => 
             {
                 setFormData({
                    parent_name: '',
                 })
         
                 setErrors({
                    parent_name: '',
                 })
                 props.onHide()
             }
  return (
    <>
       <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.timeline_modal}>
      <Modal.Header className='d-flex justify-content-between align-items-center'>
       <p className={styles.timeline_modal_title}>
            Add Parent
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
         {/* Add Parent */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Add Parent <span>*</span>
            </Form.Label>
            <Form.Select name='parent_name'
                         className={styles.add_form_input}
                         value={formData.parent_name}
                         style={{ color: formData.parent_name === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.parent_name === "" ? "13px" : "16px",
                           fontWeight: formData.parent_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.parent_name}>
                        <option value='' disabled>Select</option>
                        <option value='Parent1'>Parent1</option>
                        <option value='' disabled>0 Data</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.parent_name}
            </Form.Control.Feedback>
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
      
    </Modal>

    {/* {console.log('formData:',formData)} */}
    </>
  )
}

export default AddParent
