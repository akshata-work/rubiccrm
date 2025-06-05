import React, { useRef } from 'react'

//Css
import styles from '../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";

import { Form } from 'react-bootstrap';
import { useState } from 'react';


function Onboarding(props) {
    //FormData
         const [formData,setFormData] = useState({
            client_name: '',
            upload_agreement: '',
            other_document: '',
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
         const [errors,setErrors] = useState({
            client_name: '',
            upload_agreement: '',
            other_document: '',
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
     
         // OnChange
         const handleChange = (e) =>
         {
            const {name,value} = e.target
            const newData = {...formData}
           if((name === 'upload_agreement') || (name === 'other_document'))
           {
            const selectedFile = e.target.files[0];
            if (selectedFile) {
               setFormData({
                ...formData,
                [name]: selectedFile
               })
            }
           }
           else
           {
            newData[name] = value;
            setFormData(newData) 
           }
               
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
                client_name: '',
                upload_agreement: '',
                other_document: '',
                payment_status: '',
                payment_utr: '',
                note: '',
             })
     
             props.onHide()
            }
         }
     
         //Validate
         const validate = () =>
         {
             const {
                client_name,
                upload_agreement,
                other_document,
                payment_status,
                payment_utr,
                note,
             } = {...formData}
     
             const newErrors = {}

     
             if(client_name === '') {newErrors.client_name = 'Please enter the client name'}
    
             if(upload_agreement === '') {newErrors.upload_agreement = 'Please upload the document'}
    
             if(other_document === '') {newErrors.other_document = 'Please upload other document'}
    
             if(payment_status === '') {newErrors.payment_status = 'Please select the payment status'}

             if(payment_utr === '') {newErrors.payment_utr = 'Please enter payment utr'}

             if(note === '') {newErrors.note = 'Please enter note'}

             return newErrors
     
         }
     
         //Close
         const close_fun = () => 
         {
             setFormData({
                client_name: '',
                upload_agreement: '',
                other_document: '',
                payment_status: '',
                payment_utr: '',
                note: '',
             })
     
             setErrors({
                client_name: '',
                upload_agreement: '',
                other_document: '',
                payment_status: '',
                payment_utr: '',
                note: '',
             })
             props.onHide()
         }

    //Upload Agreement
    const upload_agreeRef = useRef()
    
    //Other Document
    const other_documentRef = useRef()
   

    const handleButtonClick = (name) => 
    {
        if(name === 'upload_agreement')
        {
            upload_agreeRef.current.click(); // Triggers the file input click   
        }
        else if(name === 'other_document')
        {
            other_documentRef.current.click(); // Triggers the file input click   
        }
    };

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
            Client Onboarding
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       {/* Client Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='client_name'
                          placeholder='Enter client name'
                          className={styles.add_form_input}
                          value={formData.client_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.client_name}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Uplaod file */}
       <Form.Group className={styles.add_form_grp}>
       <Form.Label className={styles.add_form_label}>
       Upload Agreement <span>*</span>
        </Form.Label>
           <div className={styles.upload_doc_div}
                 style={{borderColor: errors.upload_agreement !== '' ? '#dc3545' : '#DCE0E4',
                    color: errors.upload_agreement !== '' ? '#dc3545' : '#2D2E2E'
            }}
            onClick={()=>handleButtonClick('upload_agreement')}>
               {
                    formData.upload_agreement === '' ?
                    <><span>Upload here</span> <FiUpload/></> :
                    formData.upload_agreement.name
                }
           </div>
        <input
                type="file"
                name='upload_agreement'
                ref={upload_agreeRef}
                style={{ display: 'none' }}
                onChange={(e)=>handleChange(e)}
        />
        {
            errors.upload_agreement !== '' &&
            <p className='error_form_msg'>
                {errors.upload_agreement}
            </p>
        }
        </Form.Group>

                {/* Other Document */}
       <Form.Group className={styles.add_form_grp}>
       <Form.Label className={styles.add_form_label}>
       Other Document <span>*</span>
        </Form.Label>
           <div className={styles.upload_doc_div}
                style={{borderColor: errors.other_document !== '' ? '#dc3545' : '#DCE0E4',
                        color: errors.other_document !== '' ? '#dc3545' : '#2D2E2E'
                }}
                onClick={()=>handleButtonClick('other_document')}>
                {
                    formData.other_document === '' ?
                    <><span>Upload here</span> <FiUpload/></> :
                    formData.other_document.name
                }
               
           </div>
        <input
                type="file"
                name='other_document'
                ref={other_documentRef}
                style={{ display: 'none' }}
                onChange={(e)=>handleChange(e)}
        />
        {
            errors.other_document !== '' &&
            <p className='error_form_msg'>
                {errors.other_document}
            </p>
        }
        </Form.Group>

        {/* Payment Status */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Payment Status <span>*</span>
            </Form.Label>
            <Form.Select name='payment_status'
                         className={styles.add_form_input}
                         value={formData.payment_status}
                         style={{ color: formData.payment_status === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.payment_status === "" ? "13px" : "16px",
                            fontWeight: formData.payment_status === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.payment_status}>
                        <option value='' disabled>Select</option>
                        <option value='Active'>Active</option>
                        <option value='' disabled>0 Data</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.payment_status}
            </Form.Control.Feedback>
          </Form.Group>
         
         {/* Payment UTR */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Payment UTR <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='payment_utr'
                          placeholder='Enter Payment UTR'
                          className={styles.add_form_input}
                          value={formData.payment_utr}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.payment_utr}/>
            <Form.Control.Feedback type='invalid'>
                {errors.payment_utr}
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

    {/* {console.log('formData:',formData)} */}

    </>
  )
}

export default Onboarding
