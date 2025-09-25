import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import ClearSubTaskDataModal from './ClearSubTaskDataModal';

function AddSubTask(props) {
    //FormData
             const [formData,setFormData] = useState({
                subject: '',
                due_date: '',
                timeline: '',
                priority: '',
                status: '',
                assigned_to: '',
                category: '',
                attachment_url: '',
                desc: ''
             })
         
             const [errors,setErrors] = useState({})
         
         
             // OnChange
             const [clear_check,setClear_check] = useState(true)
             const handleChange = (e) =>
             {
              
                const {name,value} = e.target
                setClear_check(value !== '' ? false : true)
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
                 setFormData({
                    subject: '',
                    due_date: '',
                    timeline: '',
                    priority: '',
                    status: '',
                    assigned_to: '',
                    category: '',
                    attachment_url: '',
                    desc: ''
                 })
         
                 props.onHide()
                }
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                    subject,
                    due_date,
                    timeline,
                    priority,
                    status,
                    assigned_to,
                    category,
                    attachment_url,
                    desc
                 } = {...formData}
                
                 const urlPattern = /https?:\/\/[^\s]+/gi;

                 const newErrors = {}
         
                 if(subject === '') {newErrors.subject = 'Please enter the subject'}
        
                 if(due_date === '') {newErrors.due_date = 'Please select the due date'}
        
                 if(timeline === '') {newErrors.timeline = 'Please enter the timeline'}
        
                 if(priority === '') {newErrors.priority = 'Please select the priority'}

                 if(status === '') {newErrors.status = 'Please select the status'}
    
                 if(assigned_to === '') {newErrors.assigned_to = 'Please select assigned to'}
    
                 if(category === '') {newErrors.category = 'Please select the category'}
    
                 if(attachment_url === '') {newErrors.attachment_url = 'Please enter the attachment url'}

                 if(attachment_url !== '' && !urlPattern.test(attachment_url)) 
                {newErrors.attachment_url = 'Please enter the valid attachment url'}
    
                 if(desc === '') {newErrors.desc = 'Please enter the description'}
    
                 return newErrors
         
             }
         
             //Close
              const [close_modal,setClose_modal] = useState(false)
                                                                          const close_fun = () =>
                                                                          {
                                                                            if(!clear_check)
                                                                                        {
                                                                                           setClose_modal(true)
                                                                                        }
                                                                                        else
                                                                                        {
                                                                                         props.onHide()
                                                                                        }
                                                                                        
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
         Create Sub Task
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    {/* Subject */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Sub Task Subject <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='subject'
                       placeholder='Enter Subject'
                       className={styles.add_form_input}
                       value={formData.subject}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.subject}/>
         <Form.Control.Feedback type='invalid'>
             {errors.subject}
         </Form.Control.Feedback>
       </Form.Group>

     {/* Due Date & Timeline */}
     <Row>
        <Col md={6}>
        <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Due Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='due_date'
                       min={new Date().toISOString().split("T")[0]}
                       className={styles.add_form_input}
                       value={formData.due_date}
                       style={{ color: formData.due_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.due_date === "" ? "13px" : "16px",
                        fontWeight: formData.due_date === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.due_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.due_date}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={6}>
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Timeline <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='timeline'
                       placeholder='Enter Timeline'
                       className={styles.add_form_input}
                       value={formData.timeline}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.timeline}/>
         <Form.Control.Feedback type='invalid'>
             {errors.timeline}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>
     </Row>
    
     {/* Priority & Status */}
     <Row>
        <Col md={6}>
        <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Priority <span>*</span>
         </Form.Label>
         <Form.Select name='priority'
                      className={styles.add_form_input}
                      value={formData.priority}
                      style={{ color: formData.priority === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.priority === "" ? "13px" : "16px",
                        fontWeight: formData.priority === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.priority}>
                     <option value='' disabled>Select</option>
                     <option value='High'>High</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.priority}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={6}>
        <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Status <span>*</span>
         </Form.Label>
         <Form.Select name='status'
                      className={styles.add_form_input}
                      value={formData.status}
                      style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.status === "" ? "13px" : "16px",
                        fontWeight: formData.status === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.status}>
                     <option value='' disabled>Select</option>
                     <option value='New'>New</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.status}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>
     </Row>

      
      {/* Assigned To */}
      <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Assigned to <span>*</span>
         </Form.Label>
         <Form.Select name='assigned_to'
                      className={styles.add_form_input}
                      value={formData.assigned_to}
                      style={{ color: formData.assigned_to === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.assigned_to === "" ? "13px" : "16px",
                        fontWeight: formData.assigned_to === "" ? "300px" : "400",  }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.assigned_to}>
                     <option value='' disabled>Select</option>
                     <option value='Vikash Kumar'>Vikash Kumar</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.assigned_to}
         </Form.Control.Feedback>
       </Form.Group>

       {/* Category */}
       <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Category <span>*</span>
         </Form.Label>
         <Form.Select name='category'
                      className={styles.add_form_input}
                      value={formData.category}
                      style={{ color: formData.category === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.category === "" ? "13px" : "16px",
                        fontWeight: formData.category === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.category}>
                     <option value='' disabled>Select</option>
                     <option value='Development'>Development</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.category}
         </Form.Control.Feedback>
       </Form.Group>

        {/* Attachment URL  */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Attachment URL  <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='attachment_url'
                       placeholder='Enter Attachment URL'
                       className={styles.add_form_input}
                       value={formData.attachment_url}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.attachment_url}/>
         <Form.Control.Feedback type='invalid'>
             {errors.attachment_url}
         </Form.Control.Feedback>
       </Form.Group>

         {/* Description */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Description <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={3}
                       name='desc'
                       placeholder='Enter Description'
                       className={`${styles.add_form_input} h-100`}
                       value={formData.desc}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.desc}/>
         <Form.Control.Feedback type='invalid'>
             {errors.desc}
         </Form.Control.Feedback>
       </Form.Group>

     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
        Save
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}>
        Close
     </button>
     </div>
   </Modal.Body>
   
 </Modal>

 {
                           close_modal &&
                           <ClearSubTaskDataModal
                           show={close_modal}
                           onHide={()=>setClose_modal(false)}
                           setFormData={setFormData}
                           setErrors={setErrors}
                           add_editOnHide={()=>props.onHide()}
                           setClear_check={setClear_check}/>
                         }
 </>
  )
}

export default AddSubTask
