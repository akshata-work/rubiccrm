import React, { useEffect, useState } from 'react'
import { Form, Modal } from 'react-bootstrap'

//Css
import styles from '../../styles/CRM/AddClient.module.css'
import { AddCRMDesignation } from '../../../CommonData/AddCRMDesignation'

function EditContactModal(props) {
   // console.log('contact_data:',props.contact_data)
    
        //Add service
        const [localData,setLocaldata] = useState({
            full_name: "",
            email: '',
            phone: "",
            dob: "",
            designation: "",
               })
       
               const [errors,setErrors] = useState({})
       
               useEffect(()=>{
                   if(props.edit_id !== '')
                   {
                       const data = props.contact_data.contacts.filter((val) => val.id === props.edit_id)
                       //console.log('otherdetaildata:',data)
                       setLocaldata({
                           full_name: data[0].full_name,
                           email: data[0].email,
                           phone: data[0].phone,
                           dob: data[0].dob,
                           designation: data[0].designation,
                       })
                       
                   }
               },[props.edit_id])
       
    
        //OnChange
        const handleChange = (e) =>
            {
                const {name,value} = e.target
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
       const cancel_fun = () =>
        {
             setErrors({
                full_name: "",
                email: '',
                phone: "",
                dob: "",
                designation: "",
             })
             props.onHide()
        }
        // End of Form
    
        // Save
        const save_fun = () =>
        {
            const formErrors = validateForm()
        if (Object.keys(formErrors).length > 0) //If returning true than submits
        {
            setErrors(formErrors)
        }
        else
        {
           
            props.onHide()
        } 
            } 
        
    
        const validateForm = () => {
            const {
                full_name,
                email,
                phone,
                dob,
                designation,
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
             newErrors.dob = 'Please select date of birth'
            }
            
            if(designation === '')
            {
             newErrors.timelines = 'Please select designation'
            }
     
            return newErrors
         };
       
         //Designation
         const desg_data = AddCRMDesignation
  return (
    <>
    <Modal
         {...props}
         size="lg"
         aria-labelledby="contained-modal-title-vcenter"
         centered
         className={styles.service_modal}>
        
         <Modal.Body>
         <div className={styles.other_service_form_div}>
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
                    DOB <span>*</span>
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
                                    desg_data.map((val,index)=>{
                                        return <option value={val.value} key={index}>{val.name}</option>
                                    })
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.designation}
                    </Form.Control.Feedback>
                  </Form.Group>
                                     </div>
         
                               </div>
         <div className={styles.service_add_btn_main_div}>
                       <button className={`${styles.service_save_btn} tbl_add_btn`} 
                               onClick={(e)=>save_fun(e)}
                               >
                          Edit
                       </button>
               
                       <button className={styles.service_close_btn} 
                               onClick={()=>cancel_fun()}
                               >
                          Close
                       </button>
                       </div>
         </Modal.Body>
         
       </Modal>
 </>
  )
}

export default EditContactModal
