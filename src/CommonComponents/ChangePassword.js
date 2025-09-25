import React from 'react'

//Css
import styles from '../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";

function ChangePassword(props) {
  //FormData
  const [formData,setFormData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
 })

 const [errors,setErrors] = useState({})


 // OnChange
 const handleChange = (e) =>
 {
  props.setApi_del_msg('')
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
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const auth_token = useSelector((state)=>state.crm_authData.token)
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
        current_password: formData.current_password,
        new_password: formData.new_password,
        confirm_password: formData.confirm_password
      }
      //console.log('res_body:',res_body)
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}users/change-password`,{
        method: 'POST',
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
            current_password: '',
            new_password: '',
            confirm_password: ''
         })
      props.setToast_show(true)
      props.setApi_del_msg(res_data.message)
      props.setColor('green')
      props.onHide()
      }
      else
      {
        props.setToast_show(true)
        props.setApi_del_msg(res_data.error)
        props.setColor('red')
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
        current_password,
        new_password,
        confirm_password
     } = {...formData}

     const newErrors = {}


     if(current_password === '') {newErrors.current_password = 'Please enter the current password'}

     if(new_password === '') {newErrors.new_password = 'Please enter the new password'}

     if(confirm_password === '') {newErrors.confirm_password = 'Please enter the confirm password'}

     return newErrors

 }

 //Close
 const close_fun = () => 
 {props.setApi_del_msg('')
     setFormData({
        current_password: '',
        new_password: '',
        confirm_password: ''
     })

     setErrors({
        current_password: '',
        new_password: '',
        confirm_password: ''
     })
     props.onHide()
 }

 //Password show hide
    const [show_hide,setShow_hide] = useState(false)

    const [show_hide_confirm,setShow_hide_confirm] = useState(false)

     const [show_hide_current,setShow_hide_current] = useState(false)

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
    Change Password
    </p>

    <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
  
</Modal.Header>
<Modal.Body>


  {/*Current password */}
<Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
   Current Password <span>*</span>
    </Form.Label>
    <div className={styles.password_input_div}>
    <Form.Control type={show_hide_current ? 'text' : 'password'}
                  name='current_password'
                  placeholder='Enter current password'
                  className={styles.add_form_input}
                  value={formData.current_password}
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.current_password}/>
     {
                  !show_hide_current &&
                  <FaRegEyeSlash className={styles.password_icon}
                               onClick={()=>setShow_hide_current(true)}/>
                }
                {
                  show_hide_current &&
                  <IoEyeOutline className={styles.password_icon} 
                              onClick={()=>setShow_hide_current(false)}/>
                }
    </div>
    <Form.Control.Feedback type='invalid'>
        {errors.current_password}
    </Form.Control.Feedback>
  </Form.Group>

   {/*New password */}
<Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
   New Password <span>*</span>
    </Form.Label>
     <div className={styles.password_input_div}>
    <Form.Control type={show_hide ? 'text' : 'password'}
                  name='new_password'
                  placeholder='Enter new password'
                  className={styles.add_form_input}
                  value={formData.new_password}
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.new_password}/>
    {
                  !show_hide &&
                  <FaRegEyeSlash className={styles.password_icon}
                               onClick={()=>setShow_hide(true)}/>
                }
                {
                  show_hide &&
                  <IoEyeOutline className={styles.password_icon} 
                              onClick={()=>setShow_hide(false)}/>
                }
      </div>
    <Form.Control.Feedback type='invalid'>
        {errors.new_password}
    </Form.Control.Feedback>
  </Form.Group>

   {/*Confirm password */}
<Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
   Confirm Password <span>*</span>
    </Form.Label>
     <div className={styles.password_input_div}>
    <Form.Control type={show_hide_confirm ? 'text' : 'password'}
                  name='confirm_password'
                  placeholder='Enter confirm password'
                  className={styles.add_form_input}
                  value={formData.confirm_password}
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.confirm_password}/>
     {
                  !show_hide_confirm &&
                  <FaRegEyeSlash className={styles.password_icon}
                               onClick={()=>setShow_hide_confirm(true)}/>
                }
                {
                  show_hide_confirm &&
                  <IoEyeOutline className={styles.password_icon} 
                              onClick={()=>setShow_hide_confirm(false)}/>
                }
    </div>
    <Form.Control.Feedback type='invalid'>
        {errors.confirm_password}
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
</>
)
}

export default ChangePassword
