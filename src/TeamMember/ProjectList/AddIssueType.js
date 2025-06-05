import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';

function AddIssueType(props) {
    //FormData
                 const [formData,setFormData] = useState({
                    issue_type: ''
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
                        issue_type: ''
                     })
             
                     props.onHide()
                    }
                 }
             
                 //Validate
                 const validate = () =>
                 {
                     const {
                        issue_type,
                     } = {...formData}
             
                     const newErrors = {}
             
                     if(issue_type === '') {newErrors.issue_type = 'Please select the issue type'}
            
                     return newErrors
             
                 }
             
                 //Close
                 const close_fun = () => 
                 {
                     setFormData({
                        issue_type: '',
                     })
             
                     setErrors({
                        issue_type: '',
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
            Add Issue Type
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
         {/* Add Issue Type */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Add Issue Type <span>*</span>
            </Form.Label>
            <Form.Select name='parent_name'
                         className={styles.add_form_input}
                         value={formData.issue_type}
                         style={{ color: formData.issue_type === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.issue_type === "" ? "13px" : "16px",
                           fontWeight: formData.issue_type === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.issue_type}>
                        <option value='' disabled>Select</option>
                        <option value='Issue1'>Issue1</option>
                        <option value='' disabled>0 Data</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.issue_type}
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

export default AddIssueType
