import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";

import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { PaymentStatus } from '../../CommonData/OnBoarding/PaymentStatus';
import { GetOnBoardingList } from './GetOnBoardingList';
import { useSelector } from 'react-redux';
import ClearEditFormDataModal from './ClearEditFormDataModal';
import button_loader from '../../assets/button_loader.gif'


function EditOnboarding(props) {
    //FormData
         const [formData,setFormData] = useState({
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
         const [errors,setErrors] = useState({
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
         
         //Preffill the data
         useEffect(()=>{
            getDetails()
         },[])
        
          const auth_token = useSelector((state)=>state.crm_authData.token)
         const getDetails = async() =>
         {
            try
            {
               const res_data = await GetOnBoardingList(auth_token)
               if(res_data.status === '1')
               {
                const data_arr = res_data.data.filter((val)=>val.id === props.edit_id)
                const data = data_arr[0];

                setFormData({
                    payment_status: data.payment_status !== 'undefined' && data.payment_status !== null ?
                                    data.payment_status : '',
                    payment_utr: data.payment_utr !== 'undefined' && data.payment_utr !== null ?
                                 data.payment_utr : '',
                    note: data.remarks !== 'undefined' && data.remarks !== null ?
                                 data.remarks : '', 
                })
               }
               else
               {
                setFormData({
                    payment_status: '',
                    payment_utr: '',
                    note: '', 
                })
               }
            }
            catch(error)
            {
                console.error('Api error:',error)
            }
         }
         // OnChange
         const [clear_check,setClear_check] = useState(true)
         const handleChange = (e) =>
         {
            
            const {name,value} = e.target
            const newData = {...formData}
            setClear_check(value !== '' ? false : true)
            // if(name === 'payment_status')
            // {
            //     if(value === 'unpaid')
            //     {
            //         setFormData({
            //             ...formData,
            //             payment_status: value,
            //             payment_utr: ''
            //         })
            //     }
            //     else
            //     {
            //         newData[name] = value;
            //         setFormData(newData) 
            //     }
            // }
            // else
            // {
            //     newData[name] = value;
            //     setFormData(newData) 
            // }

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
         const [save_check,setSave_check] = useState(false)
         const handleSubmit = async(e) =>
         {
            e.preventDefault()
            setSave_check(true)
            const formerrors = validate()
            if(Object.keys(formerrors).length > 0)
            {
             setErrors(formerrors)
             setSave_check(false)
            }
            else
            {
                try
              {
               
                const res_body = {
                    payment_status: formData.payment_status,
                    payment_utr: formData.payment_status === 'paid' ? formData.payment_utr : '',
                    remarks: formData.note,
                }
                console.log('res_body:',res_body)
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}onboarding/update/${props.edit_id}`,{
                method: 'PUT',
                headers: {
                  'x-auth-token' : auth_token
                },
                body: JSON.stringify(res_body)
              })

              const res_data = await response.json()
              //console.log('res_data:',res_data)
              if(res_data.status === '1')
              {
                setFormData({
                    payment_status: '',
                    payment_utr: '',
                    note: '',
                 })
                 setSave_check(false)
                 props.setApi_del_msg(res_data.message)
                 props.setToast_show(true)
                 props.setColor('green')
              props.onHide()
              }
              else
              {
                setSave_check(false)
                props.setApi_del_msg(res_data.error)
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
                payment_status,
                payment_utr,
                note,
             } = {...formData}
     
             const newErrors = {}
    
             if(payment_status === '') {newErrors.payment_status = 'Please select the payment status'}

             if(payment_status === 'paid' && payment_utr === '') 
                {newErrors.payment_utr = 'Please enter payment utr'}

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

 //Payment Status
    const payment_arr = PaymentStatus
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
                        {
                            payment_arr.length !== 0 ?
                            payment_arr.map((val,index)=>{
                                return  <option value={val.value} key={index}>{val.name}</option>
                            })
                            :
                            <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.payment_status}
            </Form.Control.Feedback>
          </Form.Group>
         
         {/* Payment UTR */}
         {
             formData.payment_status === 'paid' &&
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
         }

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
        <button className={`${styles.save_btn} tbl_add_btn`} 
               onClick={(e)=>handleSubmit(e)}
               style={{pointerEvents : save_check ? 'none' : 'auto'}}
             >
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               } 
        </button>

        <button className={styles.close_btn} onClick={()=>close_fun()}>
           Close
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    
    {
                                  close_modal &&
                                  <ClearEditFormDataModal
                                  show={close_modal}
                                  onHide={()=>setClose_modal(false)}
                                  setFormData={setFormData}
                                  setErrors={setErrors}
                                  add_editOnHide={()=>props.onHide()}
                                  setClear_check={setClear_check}/>
                                }
    {/* {console.log('formData:',formData)} */}

    </>
  )
}

export default EditOnboarding
