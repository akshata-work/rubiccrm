import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';

//Editor
import { useSelector } from 'react-redux';
import { QuotationPaymentStatus } from '../../CommonData/QuotationPaymentStatus';
import ClearUpdatePaymentStatus from './ClearUpdatePaymentStatus';
import GetProformaDetailAPI from './GetProformaDetailAPI';

function UpdatePaymetStatus(props) {
  //FormData
       const [formData,setFormData] = useState({
        status: '',
       })
  
  
   
       const [errors,setErrors] = useState({})
   
       //Prefill
       //API
                useEffect(()=>{
                  getpmsData()
                },[])
                
      
                const getpmsData = async() =>
                {
                  try
                  {
                   const res_data = await GetProformaDetailAPI(props.proformaId,auth_token)
                    //console.log('res_data_details:',res_data)
                   if(res_data.status === '1')
                   {
                      const data = res_data.data.quotation;
                      setFormData({
                       status:  data.payment_status ?
                               data.payment_status  : ''
            
                      })
      
                      setErrors({
                        status: '',
                      })
                   }
                   else
                   {
                      setFormData({
                        status: '',
                      })
      
                      setErrors({
                       status: '',
                      })
                   }
                  }
                  catch(error)
                  {
                    console.error('API error:',error)
                  }
                }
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
       const handleSubmit = async(e) =>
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
                       status: formData.status
  
                    }
                    //console.log('res_body:',res_body)
  
                    const response = await fetch(`${process.env.REACT_APP_BASE_URL}proforma/update-status/${props.proformaId}`,{
                         method: 'PUT',
                         headers: {
                           'Content-Type' : 'application/json',
                           'x-auth-token': auth_token
                         },
                         body: JSON.stringify(res_body)
                     })
                     const res_data = await response.json()
                     //console.log('res_data:',res_data)
                     if(res_data.status === '1')
                     {
                       setFormData({
                         status: ''
                        })
         
                        //Editor
                        props.setToast_show(true)
                        props.setApi_del_msg(res_data.message)
                        props.setColor('green')
                        props.onHide()
                     }
                     else
                     {
                       props.setToast_show(true)
                       props.setToast_msg(res_data.error)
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
            status,
           } = {...formData}
   
           const newErrors = {}
  
           if(status === '') {newErrors.status = 'Please select the status'}
  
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
  
    
  
      //Priority
      const status_arr = QuotationPaymentStatus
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
      Update Payment Status
           </p>
  
           <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
         
     </Modal.Header>
     <Modal.Body>
  
     
      {/* Task Title */}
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
                       {
                        status_arr.length !== 0 ?
                        status_arr.map((val,index)=>{
                          return <option value={val.value} key={index}>{val.name}</option>
                        })
                        :
                        <option value='' disabled>0 Data</option>
                       }
           </Form.Select>
           <Form.Control.Feedback type='invalid'>
               {errors.status}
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
        
        {
             close_modal &&
             <ClearUpdatePaymentStatus
             show={close_modal}
             onHide={()=>setClose_modal(false)}
             setFormData={setFormData}
             setErrors={setErrors}
             add_editOnHide={()=>props.onHide()}
             setClear_check={setClear_check}/>
           }
  
         {/* {console.log('formData:',formData)} */}
         {/* {console.log('content:', content)} */}
         {/* {console.log('errors:', errors)} */}
        
      </>
    )
}

export default UpdatePaymetStatus
