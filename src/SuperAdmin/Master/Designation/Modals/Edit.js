import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'
import { useSelector } from 'react-redux'
import button_loader from '../../../../assets/button_loader.gif'

import Modal from 'react-bootstrap/Modal';
//Icons
import { IoClose } from "react-icons/io5";
import GetDesignation from '../GetDesignation'
import ClearEditDataModal from './ClearEditDataModal'

function Edit(props) {
    //FormData
               const [formData,setFormData] = useState({
                desgn_name: '',
                description: '',
                status: ''
               })
           
               const [errors,setErrors] = useState({})
    
              
                           //Prefilling data
                           useEffect(()=>{
                              getData()
                           },[])
                           
                           const auth_token = useSelector((state)=>state.crm_authData.token)
                           const getData = async() =>
                           {
                          //     try
                          // {
                            
                          //   const res_data = await GetDesignation(auth_token)
              
                          //   if(res_data.status === '1')
                          //   {
                          //     const data_arr = res_data.data.filter((val)=>val.id === props.val_id)
                          //     //console.log('val_id_data:',data_arr)
                          //     const data = data_arr[0]
                          //     setFormData({
                          //       desgn_name: data.desgn_name ? data.desgn_name : '',
                          //       description: data.department_desc ? data.department_desc : '',
                          //       status: data.status !== 'undefined' && data.status !== null ? data.status : ''
                          //     })
                          //   }
                          // }
                          // catch(error)
                          // {
                          //     console.error('Application errors:',error)
                          // }
                           }
           
               
               // OnChange
               const [clear_check,setClear_check] = useState(true)
               const handleChange = (e) =>
               {
                props.setApi_del_msg('')
               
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
               const reg_id = useSelector((state)=>state.crm_authData.reg_id)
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
                      
                    const res_body = {
                      desgn_name:formData.desgn_name,
                      department_desc: formData.description,
                      status: formData.status,
                    }
                    //console.log('res_body_edit:',res_body)
                    //Remove once api is integrated
                    setFormData({
                            desgn_name: '',
                            description: '',
                            status: ''
                         })
                         setSave_check(false)
                         props.setToast_show(true)
                         props.setApi_del_msg('Updated')
                         props.setColor('green')
                      props.onHide()
                    // const response = await fetch(`${process.env.REACT_APP_BASE_URL}departments/update/${props.val_id}`,{
                    //     method: 'PUT',
                    //     headers: {
                    //       'Content-Type' : 'application/json',
                    //       'x-auth-token' : auth_token
                    //     },
                    //     body: JSON.stringify(res_body)
                    //   })
        
                    //   const res_data = await response.json()
                    //   //console.log('res_data_edit:',res_data)
                    //   if(res_data.status === '1')
                    //   {
                    //     setFormData({
                    //         desgn_name: '',
                    //         description: '',
                    //         status: ''
                    //      })
                    //      setSave_check(false)
                    //      props.setToast_show(true)
                    //      props.setApi_del_msg(res_data.message)
                    //      props.setColor('green')
                    //   props.onHide()
                    //   }
                    //   else
                    //   {
                    //     setSave_check(false)
                    //     props.setToast_show(true)
                    //      props.setApi_del_msg(res_data.error)
                    //      props.setColor('red')
                    //   props.onHide()
                    //   }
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
                    desgn_name,
                    description,
                    status
                   } = {...formData}
           
                   const newErrors = {}
           
                   if(desgn_name === '') {newErrors.desgn_name = 'Please enter the designation name'}
          
                   if(description === '') {newErrors.description = 'Please enter description'}
          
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
      //Status
      const status_arr = AddStatusCRM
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
                Edit Designation
                </p>
    
                <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
              
          </Modal.Header>
          <Modal.Body>
    {/* Designation Name */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Designation Name <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='desgn_name'
                       placeholder='Enter Designation Name'
                       className={styles.add_form_input}
                       value={formData.desgn_name}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.desgn_name}/>
         <Form.Control.Feedback type='invalid'>
             {errors.desgn_name}
         </Form.Control.Feedback>
       </Form.Group>


     {/* Description	 */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Description <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={5}
                       name='description'
                       placeholder='Enter Description'
                       className={`${styles.add_form_input} h-auto`}
                       value={formData.description}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.description}/>
         <Form.Control.Feedback type='invalid'>
             {errors.description}
         </Form.Control.Feedback>
       </Form.Group>

        {/* Status */}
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
           Cancel
        </button>
        </div>
          </Modal.Body>
          
        </Modal>

         {
                                  close_modal &&
                                  <ClearEditDataModal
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

export default Edit
