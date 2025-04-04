import React from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { FunUpdateAPI } from './FunUpdateAPI';

function FollowUp({props}) {
      //FormData
             const [formData,setFormData] = useState({
                meeting_subj: '',
                due_date: '',
                remark: '',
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
                         [name]: null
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
                    //Call the API common one
                    const res_data = FunUpdateAPI() //pass body
                 setFormData({
                    meeting_subj: '',
                    due_date: '',
                    remark: '',
                 })
         
                 props.onHide()
                }
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                    meeting_subj,
                    due_date,
                 } = {...formData}
         
                 const newErrors = {}
         
                 if(meeting_subj === '') {newErrors.meeting_subj = 'Please enter the meeting subject'}
        
                 if(due_date === '') {newErrors.due_date = 'Please select date'}
        
                 return newErrors
         
             }
         
             //Close
             const close_fun = () => 
             {
                 setFormData({
                    meeting_subj: '',
                    due_date: '',
                    remark: '',
                 })
         
                 setErrors({
                    meeting_subj: '',
                    due_date: '',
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
            {/* Meeting Subject */}
          <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Meeting Subject <span>*</span>
                </Form.Label>
                <Form.Control type='text'
                              name='meeting_subj'
                              placeholder='Enter meeting subject'
                              className={styles.add_form_input}
                              value={formData.meeting_subj}
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.meeting_subj}/>
                <Form.Control.Feedback type='invalid'>
                    {errors.meeting_subj}
                </Form.Control.Feedback>
              </Form.Group>
              
    
               {/* Due Date */}
           <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Due date <span>*</span>
                </Form.Label>
                <Form.Control type='date'
                              name='due_date'
                              className={styles.add_form_input}
                              value={formData.due_date}
                              style={{ color: formData.due_date === "" ? "#CBCBCB" : "#000000" }} 
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.due_date}/>
                <Form.Control.Feedback type='invalid'>
                    {errors.due_date}
                </Form.Control.Feedback>
              </Form.Group>
    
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

export default FollowUp
