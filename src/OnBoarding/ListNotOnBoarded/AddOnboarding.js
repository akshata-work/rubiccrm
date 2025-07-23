import React, { useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";

import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { PaymentStatus } from '../../CommonData/OnBoarding/PaymentStatus';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ClearAddFormDataModal from './ClearAddFormDataModal';
import button_loader from '../../assets/button_loader.gif'


function AddOnboarding(props) {
    //FormData
         const [formData,setFormData] = useState({
            upload_agreement: '',
            other_document: '',
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
         const [errors,setErrors] = useState({
            upload_agreement: '',
            other_document: '',
            payment_status: '',
            payment_utr: '',
            note: '',
         })
     
     
         // OnChange
         const [clear_check,setClear_check] = useState(true)
         const handleChange = (e) =>
         {props.setApi_del_msg('')
          
            const {name,value} = e.target
            setClear_check(value !== '' ? false : true)
            const newData = {...formData}
            if(name === 'payment_status')
            {
                if(value === 'unpaid')
                {
                    setFormData({
                        ...formData,
                        payment_status: value,
                        payment_utr: ''
                    })
                }
                else
                {
                    newData[name] = value;
                    setFormData(newData) 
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
         const auth_token = useSelector((state)=>state.crm_authData.token)
         const navigate = useNavigate()
         const [save_check,setSave_check] = useState(false)
         const handleSubmit = async (e) =>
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
                //console.log('props.serv_arr:',props.serv_arr)
                var formdata = new FormData()
                formdata.append('client_id',props.client_id)
                formdata.append('service_ids[]',props.serv_arr)
                formdata.append('payment_status',formData.payment_status)
                formdata.append('payment_utr',formData.payment_utr)
                formdata.append('remarks',formData.note)
                formdata.append('agreement_file',formData.upload_agreement)
                formdata.append('document_file',formData.other_document)
              
                // Logging the FormData contents
            // for (let [key, value] of formdata.entries()) {
            //     console.log(`${key}:`, value);
            //  }

              const response = await fetch(`${process.env.REACT_APP_BASE_URL}onboarding/add`,{
                method: 'POST',
                headers: {
                  'x-auth-token' : auth_token
                },
                body: formdata
              })

              const res_data = await response.json()
              //console.log('res_data:',res_data)
              if(res_data.status === '1')
              {
                setFormData({
                    upload_agreement: '',
                    other_document: '',
                    payment_status: '',
                    payment_utr: '',
                    note: '',
                 })
              setSave_check(false)
              navigate('/onboarded-clients')
              props.onHide()
              }
              else
              {
                setSave_check(false)
                props.setToast_show(true)
                props.setApi_del_msg(res_data.error)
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
              upload_agreement,
              other_document,
              payment_status,
              payment_utr,
              note,
             } = {...formData}
     
             const newErrors = {}

             const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

              const urlPattern_doc = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
    
             if(payment_status === '') {newErrors.payment_status = 'Please select the payment status'}

             if(payment_status === 'paid' && payment_utr === '') 
                {newErrors.payment_utr = 'Please enter payment utr'}

             if(note === '') {newErrors.note = 'Please enter note'}

              if((upload_agreement !== '') && (!urlPattern.test(upload_agreement)))
                 {
                   newErrors.upload_agreement = 'Please enter valid the agreement url'
                  }

               if((other_document !== '') && (!urlPattern_doc.test(other_document)))
                 {
                   newErrors.other_document = 'Please enter valid the document url'
                  }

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


        {/* Uplaod file */}
       {/* <Form.Group className={styles.add_form_grp}>
       <Form.Label className={styles.add_form_label}>
       Upload Agreement
        </Form.Label>
           <div className={styles.upload_doc_div}
            onClick={()=>handleButtonClick('upload_agreement')}>
               {
                    formData.upload_agreement === '' ?
                    <><span>Upload here</span> <FiUpload/></> :
                    formData.upload_agreement.name
                }
           </div>
        <input
                type="file"
                accept="image/*,application/pdf"
                name='upload_agreement'
                ref={upload_agreeRef}
                style={{ display: 'none' }}
                onChange={(e)=>handleChange(e)}
        />
        
        </Form.Group> */}
         <Form.Group className={styles.add_form_grp}>
                 <Form.Label className={styles.add_form_label}>
                 Upload Agreement
                 </Form.Label>
                 <Form.Control type='text'
                               name='upload_agreement'
                               placeholder='Enter Agreement URL'
                               className={styles.add_form_input}
                               value={formData.upload_agreement}
                               onChange={(e)=> handleChange(e)}
                               isInvalid={!!errors.upload_agreement}/>
                 <Form.Control.Feedback type='invalid'>
                     {errors.upload_agreement}
                 </Form.Control.Feedback>
               </Form.Group>

                {/* Other Document */}
       {/* <Form.Group className={styles.add_form_grp}>
       <Form.Label className={styles.add_form_label}>
       Other Document
        </Form.Label>
           <div className={styles.upload_doc_div}
                // style={{borderColor: errors.other_document !== '' ? '#dc3545' : '#DCE0E4',
                //         color: errors.other_document !== '' ? '#dc3545' : '#2D2E2E'
                // }}
                onClick={()=>handleButtonClick('other_document')}>
                {
                    formData.other_document === '' ?
                    <><span>Upload here</span> <FiUpload/></> :
                    formData.other_document.name
                }
               
           </div>
        <input
                type="file"
                accept="image/*,application/pdf"
                name='other_document'
                ref={other_documentRef}
                style={{ display: 'none' }}
                onChange={(e)=>handleChange(e)}
        />
        
        </Form.Group> */}
          <Form.Group className={styles.add_form_grp}>
                 <Form.Label className={styles.add_form_label}>
                 Other Document
                 </Form.Label>
                 <Form.Control type='text'
                               name='other_document'
                               placeholder='Enter Document URL'
                               className={styles.add_form_input}
                               value={formData.other_document}
                               onChange={(e)=> handleChange(e)}
                               isInvalid={!!errors.other_document}/>
                 <Form.Control.Feedback type='invalid'>
                     {errors.other_document}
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
                                  <ClearAddFormDataModal
                                  show={close_modal}
                                  onHide={()=>setClose_modal(false)}
                                  setFormData={setFormData}
                                  setErrors={setErrors}
                                  add_editOnHide={()=>props.onHide()}
                                  setClear_check={setClear_check}/>
                                }
    {/* {console.log('formData:',formData)}
    {console.log('errors:',errors)} */}

    </>
  )
}

export default AddOnboarding
