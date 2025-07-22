import React, { useEffect, useRef } from 'react'

//Css
import styles from '../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import useGetDepartments from '../../CustomHooks/useGetDepartments';
import { AddUserRole } from '../../CommonData/AddUserRole';
import { useSelector } from 'react-redux';
import { GetUserDetails } from './GetUserDetails';
import {format} from 'date-fns'
import ClearEditDataModal from './ClearEditDataModal';
import button_loader from '../../assets/button_loader.gif'

import Select from 'react-select';

import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";

function EditModal(props) {
    //FormData
    const [formData,setFormData] = useState({
      fname: '',
      lname: '',
      email: '',
      mobile: '',
      role: '',
      //dept: '',
      dob: '',
      joining_date: '',
      addr: '',
      password: ''
   })

   const [errors,setErrors] = useState({
    fname: '',
      lname: '',
      email: '',
      mobile: '',
      role: '',
      dept: '',
      dob: '',
      joining_date: '',
      addr: '',
      password: ''
   })


//Departments
const dept_arr_api = useGetDepartments()
const dept_arr = dept_arr_api.filter((val)=>val.status !== 0).map((val)=>({
                value: val.id,
                label: val.department_name
            }))
// console.log('dept_arr:',dept_arr)
const [selectedOptions, setSelectedOptions] = useState([]);
 const selected_arr_length = useRef(null)

   useEffect(()=>{
    getEditDetail()
   },[props.edit_id,dept_arr_api])
   
   const getEditDetail = async() =>
   {
    const res_data = await GetUserDetails(props.edit_id,auth_token)
    //console.log('res_data_edit:',res_data)
    if(res_data.status === '1')
    {
      const data = res_data.data
       setFormData({
        fname: data.first_name ? data.first_name : '',
        lname: data.last_name ? data.last_name : '',
        email: data.email  ? data.email : '',
        mobile: data.mobile_number ? data.mobile_number : '',
        role: data.user_role  ? data.user_role : '',
        //dept: data.department  ? data.department : '',
        dob: data.dob ? format(new Date(data.dob),'yyyy-MM-dd'): '',
        joining_date: data.joining_date ? data.joining_date : '',
        addr: data.address ? data.address : '',
        password: data.password ? data.password : ''
       })

       //Department multiselect
       if(data.department)
       {
        //String(data.department) since multiselect is not implemented in backend
       const dept_arr_local = String(data.department).split(',').map(Number);//This makes string to number
       const dept_arr_final = dept_arr.length !== 0 ?
       dept_arr.filter(item => dept_arr_local.includes(item.value)).map((val)=>({
        value: val.value,
      label: val.label
      }))
      :
      []
      setSelectedOptions(dept_arr_final)
      selected_arr_length.current = dept_arr_final.length //To keep track the array length
       }
    }
   }

   // OnChange
   const [clear_check,setClear_check] = useState(true)
   const handleChange = (e) =>
   {
    props.setApi_del_msg('')
    
      const {name,value} = e.target
      setClear_check(value !== '' ? false : true)
      const newData = {...formData}
      if(name === 'mobile')
          {
              const val = e.target.value.replace(/[^0-9]/g,'')
              newData[name] = val;
              setFormData(newData)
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
               [name]: null
           })
       }
   }
   // End of OnChange

   //On Submit
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const auth_token = useSelector((state)=>state.crm_authData.token)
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
           reg_id: reg_id,
           first_name: formData.fname,
           last_name: formData.lname,
           email: formData.email,
           mobile_number: formData.mobile,
           user_role: formData.role,
          //  department: formData.dept,
          department: selectedOptions.map((val)=>(
                  val.value
                 )).toString(),//Check once changes done in api
           dob: formData.dob,
           joining_date: formData.joining_date,
           address: formData.addr,
           //password_hash: formData.password, //Uncomment once added in api
        }
       //console.log('res_body:',res_body)
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}users/edit/${props.edit_id}`,{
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
            fname: '',
            lname: '',
            email: '',
            mobile: '',
            role: '',
            // dept: '',
            dob: '',
            joining_date: '',
            addr: '',
            password: ''
         })
         setSelectedOptions([])
         setSave_check(false)
         props.setToast_show(true)
         props.setApi_del_msg(res_data.message)
         props.setColor('green')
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
          fname,
          lname,
          email,
          mobile,
          role,
          dob,
          joining_date,
          addr,
          password
       } = {...formData}

       const newErrors = {}

       const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
       const email_check = email.match(emailFormat);

       if(fname === '') {newErrors.fname = 'Please enter the first name'}

       if(lname === '') {newErrors.lname = 'Please enter the last name'}

       if(email === '') {newErrors.email = 'Please enter the email'}

       if(email !== '' && email_check === null) {newErrors.email = 'Please enter valid email'}

       if(mobile === '') {newErrors.mobile = 'Please enter the mobile number'}

       if(mobile !== '' && mobile.length < 10) {newErrors.mobile = 'Please enter the valid mobile number'}
       
       if(role === '') {newErrors.role = 'Please select the role'}

       if(selectedOptions.length === 0) {newErrors.dept = 'Please select department'}

       if(dob === '') {newErrors.dob = 'Please enter the dob'}

       if(joining_date === '') {newErrors.joining_date = 'Please enter the joining date'}

       if(addr === '') {newErrors.addr = 'Please enter the address'}

       if(password === '') {newErrors.password = 'Please enter the password'}


       return newErrors

   }

   //Close
   const [close_modal,setClose_modal] = useState(false)
   const close_fun = () =>
   {
    if((!clear_check) || (selectedOptions.length !== selected_arr_length.current))
     {
      setClose_modal(true)
     }
     else
     {
        props.onHide()
     }
                                                                                      
    }


//User Role
const user_role_arr = AddUserRole

 //Password show hide
    const [show_hide,setShow_hide] = useState(false)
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
         Edit User
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
     <Row>
       <Col lg={6}>
       {/* fname */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         First Name <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='fname'
                       placeholder='Enter first name'
                       className={styles.add_form_input}
                       value={formData.fname}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.fname}/>
         <Form.Control.Feedback type='invalid'>
             {errors.fname}
         </Form.Control.Feedback>
       </Form.Group>
       </Col>

       <Col lg={6} className='ps-lg-0'>
        {/* lname */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Last Name <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='lname'
                       placeholder='Enter last name'
                       className={styles.add_form_input}
                       value={formData.lname}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.lname}/>
         <Form.Control.Feedback type='invalid'>
             {errors.lname}
         </Form.Control.Feedback>
       </Form.Group>
       </Col>
     </Row>
    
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
      
      {/* Mobile No */}
      <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Mobile No <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='mobile'
                       maxLength={10}
                       placeholder='Enter mobile no'
                       className={styles.add_form_input}
                       value={formData.mobile}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.mobile}/>
         <Form.Control.Feedback type='invalid'>
             {errors.mobile}
         </Form.Control.Feedback>
       </Form.Group>

       {/* Role */}
       <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Role <span>*</span>
         </Form.Label>
         <Form.Select name='role'
                      className={styles.add_form_input}
                      value={formData.role}
                      style={{ color: formData.role === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.role === "" ? "13px" : "16px",
                        fontWeight: formData.role === "" ? "300px" : "400", }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.role}>
                     <option value='' disabled>Select</option>
                     {
                       user_role_arr.length !== 0 ?
                       user_role_arr.map((val,index)=>{
                         return <option value={val.value} key={index}>{val.name}</option>
                       })
                       :
                       <option value='' disabled>0 Data</option>
                     }
                     
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.role}
         </Form.Control.Feedback>
       </Form.Group>

       {/* Department */}
       {/* <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Department <span>*</span>
         </Form.Label>
         <Form.Select name='dept'
                      className={styles.add_form_input}
                      value={formData.dept}
                      style={{ color: formData.dept === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.dept === "" ? "13px" : "16px",
                        fontWeight: formData.dept === "" ? "300px" : "400", }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.dept}>
                     <option value='' disabled>Select</option>
                     {
                       ((dept_arr.length !== 0) &&
                    (dept_arr.filter((val)=>val.status !== 0).length !==0 )) ?
                       dept_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                         return <option value={val.id} key={index}>{val.department_name}</option>
                       })
                       :
                       <option value='' disabled>0 Data</option>
                     }
                     
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.dept}
         </Form.Control.Feedback>
       </Form.Group> */}
        <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Department <span>*</span>
         </Form.Label>
         <Select
                isMulti
                options={dept_arr}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={errors.dept !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }/>

          {
            errors.dept !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.dept}
            </p>
          }
       </Form.Group>

        {/* DOB */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         DOB <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='dob'
                       max="1999-12-31"
                       className={styles.add_form_input}
                       value={formData.dob}
                       style={{ color: formData.dob === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.dob === "" ? "13px" : "16px",
                        fontWeight: formData.dob === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.dob}/>
         <Form.Control.Feedback type='invalid'>
             {errors.dob}
         </Form.Control.Feedback>
       </Form.Group>

         {/* Joining Date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Joining Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='joining_date'
                       min={new Date().toISOString().split("T")[0]}
                       className={styles.add_form_input}
                       value={formData.joining_date}
                       style={{ color: formData.joining_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.joining_date === "" ? "13px" : "16px",
                        fontWeight: formData.joining_date === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.joining_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.joining_date}
         </Form.Control.Feedback>
       </Form.Group>

    {/* Address */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Address <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={3}
                       name='addr'
                       placeholder='Enter address'
                       className={`${styles.add_form_input} h-auto`}
                       value={formData.addr}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.addr}/>
         <Form.Control.Feedback type='invalid'>
             {errors.addr}
         </Form.Control.Feedback>
       </Form.Group>

    {/* password */}
           <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Password <span>*</span>
                </Form.Label>
                <div className={styles.password_input_div}>
                <Form.Control type={show_hide ? 'text' : 'password'}
                              name='password'
                              placeholder='Enter password'
                              className={styles.add_form_input}
                              value={formData.password}
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.password}/>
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
                    {errors.password}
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
                           setSelectedOptions={setSelectedOptions}
                           add_editOnHide={()=>props.onHide()}
                           setClear_check={setClear_check}/>
                         }

                     
 </>
  )
}

export default EditModal
