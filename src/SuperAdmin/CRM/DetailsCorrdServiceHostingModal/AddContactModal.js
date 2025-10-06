import React, { useEffect, useState } from 'react'
import { Form, Modal } from 'react-bootstrap'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import { useSelector } from 'react-redux'
import useGetClients from '../../../CustomHooks/useGetClients'
import useGetAllClients from '../../../CustomHooks/useGetAllClients';

import { IoClose } from 'react-icons/io5'
import ClearAddContactDataModal from './ClearAddContactDataModal'
import useDesignation from '../../../CustomHooks/useDesignation'
import button_loader from '../../../assets/button_loader.gif'

function AddContactModal(props) {
     //Add service
            const [localData,setLocaldata] = useState({
                full_name: "",
                email: '',
                phone: "",
                dob: "",
                designation: "",
                company_id: ''
                   })
           
                   const [errors,setErrors] = useState({})
           
                  
           
        
            //OnChange
            const [clear_check,setClear_check] = useState(true)
            const handleChange = (e) =>
                {
                  
                  props.setApi_del_ter_msg('')
                    const {name,value} = e.target
                    setClear_check(value !== '' ? false : true)
                    const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
             
                     if(urlPattern.test(value))
                     {
                       setLocaldata({
                        ...localData,
                        [name]: ''
                       })
                     }
                     else
                     {
                        if(name === 'phone')
                            {
                             const val = e.target.value.replace(/[^0-9]/g,'')
                             setLocaldata({
                                ...localData,
                                [name]: val
                               })
                             }
                            else
                            {
                                setLocaldata({
                                    ...localData,
                                    [name]: value
                                   })
                            }
                        
                       }
             
                          //Clearing the errors
                      if (!!errors[name]) {
                         setErrors({
                            ...errors,
                            [name]: null
                         });
                     }
                }
            
            //Cancel Form
             const [close_modal,setClose_modal] = useState(false)
                                     const cancel_fun = () =>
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
            // End of Form
        
            // Save
            const auth_token = useSelector((state)=>state.crm_authData.token)
            const [save_check,setSave_check] = useState(false)
            const save_fun = async() =>
            {
                const formErrors = validateForm()
                setSave_check(true)
            if (Object.keys(formErrors).length > 0) //If returning true than submits
            {
                setErrors(formErrors)
                setSave_check(false)
            }
            else
            {
                try
                      {
                        
                      const res_body = {
                        full_name:localData.full_name,
                        email: localData.email,
                        phone: localData.phone,
                        dob: localData.dob,
                        designation: localData.designation,
                        company_id: localData.company_id,
                      }
                      console.log('res_body:',res_body)
                      const response = await fetch(`${process.env.REACT_APP_BASE_URL}contact/add`,{
                        method: 'POST',
                        headers: {
                          'Content-Type' : 'application/json',
                          'x-auth-token' : auth_token
                        },
                        body: JSON.stringify(res_body)
                      })
        
                      const res_data = await response.json()
                      console.log('res_data:',res_data)
                      if(res_data.status === '1')
                      {
                        setLocaldata({
                            full_name: "",
                            email: '',
                            phone: "",
                            dob: "",
                            designation: "",
                           company_id: ''
                         })
               
                      props.onHide()
                      props.setApi_del_ter_msg(res_data.message)
                      props.setToast_show(true)
                      props.setColor('green')
                      setSave_check(false)
                      }
                      else
                      {
                        props.onHide()
                      props.setApi_del_ter_msg(res_data.message)
                      props.setToast_show(true)
                      props.setColor('red')
                      setSave_check(false)
                      }
                    }
                    catch(error)
                    {
                      console.error('API error:',error)
                    }
            } 
                } 
            
        
            const validateForm = () => {
                const {
                    full_name,
                    email,
                    phone,
                    dob,
                    designation,
                    company_id
                } = localData
         
                const newErrors = {}
    
                const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
         
                if(localData.full_name === '')
                {
                 newErrors.full_name = 'Please enter full name'
                }
        
                if(localData.email === '')
                {
                 newErrors.email = 'Please enter email'
                }
    
                if(localData.email !== '' && localData.email.match(emailFormat) === null)
                {
                    newErrors.email = 'Please enter valid email'
                }
         
                if(phone === '')
                {
                 newErrors.phone = 'Please enter phone'
                }
    
                if(phone !== '' && phone.length < 10)
                {
                 newErrors.phone = 'Please enter valid phone'
                }
         
                if(dob === '')
                {
                 //newErrors.dob = 'Please select date of birth'
                }
                
                if(designation === '')
                {
                 newErrors.designation = 'Please select designation'
                }

                if(company_id === '')
                {
                 newErrors.company_id = 'Please select company'
                }
         
                return newErrors
             };
           
             //Designation
             const desg_data = useDesignation()

             //Clients
             const client_arr = useGetAllClients()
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
            Add Contact
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>cancel_fun()}/>
          
      </Modal.Header>
         <Modal.Body>
                               <div>
                               <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Full Name <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='full_name'
                                  placeholder='Enter Full Name'
                                  className={styles.add_form_input}
                                  value={localData.full_name}
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.full_name}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.full_name}
                    </Form.Control.Feedback>
                  </Form.Group>
                                 </div>
         
                                 <div>
                                 <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Email <span>*</span>
                    </Form.Label>
                    <Form.Control type='email'
                                  name='email'
                                  placeholder='Enter Email'
                                  className={styles.add_form_input}
                                  value={localData.email}
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.email}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>
                                 </div>
         
                                  
                                 <div>
                                 <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Phone <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='phone'
                                  maxLength={10}
                                  placeholder='Enter Phone'
                                  className={styles.add_form_input}
                                  value={localData.phone}
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.phone}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.phone}
                    </Form.Control.Feedback>
                  </Form.Group>
                                 </div>
                       
                                 <div>
                                 <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    DOB <span></span>
                    </Form.Label>
                    <Form.Control type='date'
                                  max="1999-12-31"
                                  name='dob'
                                  className={styles.add_form_input}
                                  value={localData.dob}
                                  style={{ color: localData.dob === "" ? "#CBCBCB" : "#000000",
                                    fontSize: localData.dob === "" ? "13px" : "16px",
                                    fontWeight: localData.dob === "" ? "300px" : "400", }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.dob}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.dob}
                    </Form.Control.Feedback>
                  </Form.Group>
                                 </div>
                                
                                 <div>
                                 <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   Designation <span>*</span>
                    </Form.Label>
                    <Form.Select name='designation'
                                 className={styles.add_form_input}
                                 value={localData.designation}
                                 style={{ color: localData.designation === "" ? "#CBCBCB" : "#000000",
                                  fontSize: localData.designation === "" ? "13px" : "16px",
                                  fontWeight: localData.designation === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.designation}>
                                <option value='' disabled>Select</option>
                                {
                                  desg_data.length !== 0 ?
                                    desg_data.map((val,index)=>{
                                        return <option value={val.id} key={index}>{val.designation}</option>
                                    })
                                    :
                                    <option value='' disabled>0 Data</option>
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.designation}
                    </Form.Control.Feedback>
                  </Form.Group>
                                     </div>

                                     <div>
                                 <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   Company <span>*</span>
                    </Form.Label>
                    <Form.Select name='company_id'
                                 className={styles.add_form_input}
                                 value={localData.company_id}
                                 style={{ color: localData.company_id === "" ? "#CBCBCB" : "#000000",
                                  fontSize: localData.company_id === "" ? "13px" : "16px",
                                  fontWeight: localData.company_id === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.company_id}>
                                <option value='' disabled>Select</option>
                                {   
                                    client_arr.length !== 0 ?
                                    client_arr.map((val,index)=>{
                                        return <option value={val.id} key={index}>{val.company_name}</option>
                                    })
                                    :
                                    <option value='' disabled>0 Data</option>
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.designation}
                    </Form.Control.Feedback>
                  </Form.Group>
                                     </div>

                        
         

                

         <div className={styles.add_btn_main_div}>
                <button className={`${styles.save_btn} tbl_add_btn`} 
                        style={{pointerEvents : save_check ? 'none' : 'auto'}} 
                        onClick={(e)=>save_fun(e)}>
                    {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               }
                </button>
        
                <button className={styles.close_btn} onClick={()=>cancel_fun()}>
                   Cancel
                </button>
                </div>
         </Modal.Body>
         
       </Modal>

       {
                       close_modal &&
                       <ClearAddContactDataModal
                       show={close_modal}
                       onHide={()=>setClose_modal(false)}
                       setLocaldata={setLocaldata}
                       setErrors={setErrors}
                       add_editOnHide={()=>props.onHide()}
                       setClear_check={setClear_check}/>
                     }
 </>
  )
}

export default AddContactModal
