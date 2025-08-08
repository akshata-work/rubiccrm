import React, { useRef } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";

import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ClearEmailFormDataModal from './ClearEmailFormDataModal';

function EmailFormModal(props) {
     //FormData
             const [formData,setFormData] = useState({
                email: '',
                cc_email: '',
                upload_quotation: '',
                note: '',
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
                         [name]: ''
                     })
                 }
             }
             // End of OnChange
         
             //On Submit
             const auth_token = useSelector((state)=>state.crm_authData.token)
             const navigate = useNavigate()
             const handleSubmit = async (e) =>
             {
                e.preventDefault()
                const formerrors = validate()
                if(Object.keys(formerrors).length > 0)
                {
                 setErrors(formerrors)
                }
                else
                {
                    try
                  {
                    //console.log('props.serv_arr:',props.serv_arr)
                    var formdata = new FormData()
                    formdata.append('email',formData.email)
                    formdata.append('cc_email',formData.cc_email)
                    formdata.append('note',formData.note)
                    formdata.append('document_file',props.email_file)
                  
                    // Logging the FormData contents
                // for (let [key, value] of formdata.entries()) {
                //     console.log(`${key}:`, value);
                //  }
        
                 navigate('/view-proforma')
                 props.onHide()
    
                 
                }
                catch(error)
                {
                  console.error('API error:',error)
                }
                }
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                    email,
                    cc_email,
                    note,
                 } = {...formData}
         
                 const newErrors = {}
                
                  const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
                  const email_check = email.match(emailFormat);
                  const cc_email_check = cc_email.match(emailFormat);

                 if(email === '') {newErrors.email = 'Please enter the email'}
    
                 if(email !== '' && email_check === null) {newErrors.email = 'Please enter valid email'}
                 
                 if(cc_email === '') {newErrors.cc_email = 'Please enter the cc email'}
    
                  if(cc_email !== '' && cc_email_check === null) {newErrors.cc_email = 'Please enter valid cc email'}
    
                 if(note === '') {newErrors.note = 'Please enter note'}
    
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
            Send Email
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       
       
        
        {/* email */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Email <span>*</span>
            </Form.Label>
            <Form.Control type='email'
                          name='email'
                          placeholder='Enter email'
                          className={styles.add_form_input}
                          value={formData.email}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.email}/>
            <Form.Control.Feedback type='invalid'>
                {errors.email}
            </Form.Control.Feedback>
          </Form.Group>

          {/* cc email */}
                 <Form.Group className={styles.add_form_grp}>
                      <Form.Label className={styles.add_form_label}>
                      CC Email <span>*</span>
                      </Form.Label>
                      <Form.Control type='email'
                                    name='cc_email'
                                    placeholder='Enter cc email'
                                    className={styles.add_form_input}
                                    value={formData.cc_email}
                                    onChange={(e)=> handleChange(e)}
                                    isInvalid={!!errors.cc_email}/>
                      <Form.Control.Feedback type='invalid'>
                          {errors.cc_email}
                      </Form.Control.Feedback>
                    </Form.Group>
       {/* Note */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='note'
                          placeholder='Enter note'
                          className={`${styles.add_form_input} h-100`}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.note}/>
            <Form.Control.Feedback type='invalid'>
                {errors.note}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Uplaod file */}
       <Form.Group className={styles.add_form_grp}>
       <Form.Label className={styles.add_form_label}>
       Uploded Quotation <span>*</span>
        </Form.Label>
           <div className={styles.upload_doc_div}
                style={{pointerEvents: 'none'}}>
               {
                props.email_file ? props.email_file.name : ''
               }
           </div>
       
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
                         <ClearEmailFormDataModal
                         show={close_modal}
                         onHide={()=>setClose_modal(false)}
                         setFormData={setFormData}
                         setErrors={setErrors}
                         add_editOnHide={()=>props.onHide()}
                         setClear_check={setClear_check}/>
                       }
    {/* {console.log('email_file:',props.email_file)} */}
    </>
  )
}

export default EmailFormModal
