import React from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import ClearTerminationDataModal from './ClearTerminationDataModal';

function TerminationModal(props) {
    //FormData
                 const [formData,setFormData] = useState({
                    termination_date:'',
                    remarks: '',
                 })
             
                 const [errors,setErrors] = useState({})
                 const auth_token = useSelector((state)=>state.crm_authData.token)
             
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
                  const [api_msg,setApi_msg] = useState('')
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
                        
                      const res_body = {
                        termination_date:formData.termination_date,
                        remarks: formData.remarks,
                      }
                      //console.log('res_body:',res_body)
                      const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/terminate/${props.service_id}`,{
                        method: 'PUT',
                        headers: {
                          'Content-Type' : 'application/json',
                          'x-auth-token' : auth_token
                        },
                        body: JSON.stringify(res_body)
                      })
        
                      const res_data = await response.json()
                      //console.log('res_data:',res_data)
                      if(res_data.status === '1')
                      {
                        setFormData({
                        termination_date:'',
                        remarks: '',
                         })
                         props.setApi_del_ter_msg(res_data.message)
                         props.setToast_show(true)
                         props.setColor('green')
                         
                      props.onHide()
                      }
                      else
                      {
                        props.setApi_del_ter_msg(res_data.error)
                        props.setToast_show(true)
                        props.setColor('red')
                        props.onHide()
                      }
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
                        termination_date,
                        remarks,
                     } = {...formData}
             
                     const newErrors = {}
        
                    if(termination_date === '') {newErrors.termination_date = 'Please select the termination date'}
        
                     if(remarks === '') {newErrors.remarks = 'Please enter remarks'}
        
                     return newErrors
             
                 }
             
                 //Close
                 const [clear_modal,setClear_modal] = useState(false)
                              const close_fun = () => 
                              {
                               props.setApi_del_ter_msg('')
                               if(!clear_check)
                               {
                                  setClear_modal(true)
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
         Terminate Service
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
     
         {/* Termination Date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Termination Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='termination_date'
                       min={new Date().toISOString().split("T")[0]}
                       className={styles.add_form_input}
                       value={formData.termination_date}
                       style={{ color: formData.termination_date === "" ? "#CBCBCB" : "#000000",
                         fontSize: formData.termination_date === "" ? "13px" : "16px",
                         fontWeight: formData.termination_date === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.termination_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.termination_date}
         </Form.Control.Feedback>
       </Form.Group>

       {/* Remarks */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Remarks <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={3}
                       name='remarks'
                       placeholder='Enter Remarks'
                       className={`${styles.add_form_input} h-auto`}
                       value={formData.remarks}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.remarks}/>
         <Form.Control.Feedback type='invalid'>
             {errors.remarks}
         </Form.Control.Feedback>
       </Form.Group>

       {
       api_msg !== '' &&
       <p className='error_form_msg'>
        {api_msg}
       </p>
     }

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

  {
       clear_modal &&
       <ClearTerminationDataModal
        show={clear_modal}
        onHide={()=>setClear_modal(false)}
        setFormData={setFormData}
        setErrors={setErrors}
        editOnHide={()=>props.onHide()}
        setClear_check={setClear_check}/>
     }
 </>
  )
}

export default TerminationModal
