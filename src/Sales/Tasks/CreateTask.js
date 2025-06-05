import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { PMSPriority } from '../../CommonData/PMSPriority';
import ClearCreateTaskData from './ClearCreateTaskData';

function CreateTask(props) {
    //FormData
             const [formData,setFormData] = useState({
                subject: '',
                due_date: '',
                priority: '',
                assigned_to: '',
                attachment_url: '',
                desc: ''
             })
         
             const [errors,setErrors] = useState({
              subject: '',
              due_date: '',
              priority: '',
              assigned_to: '',
              attachment_url: '',
              desc: ''
             })
         
         
             // OnChange
             const [clear_check,setClear_check] = useState(true)
             const handleChange = (e) =>
             {
              
                const {name,value} = e.target
                setClear_check(value !== '' ? false : true)
                const newData = {...formData}
                if(name === 'attachment_url')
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
             const auth_token = useSelector((state)=>state.crm_authData.token)
             const reg_id = useSelector((state)=>state.crm_authData.reg_id)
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
                    const formdata = new FormData()
                    formdata.append('title',formData.subject)
                    formdata.append('description',formData.desc)
                    formdata.append('assigned_by',reg_id)
                    formdata.append('assigned_to',formData.assigned_to)
                    formdata.append('priority',formData.priority)
                    formdata.append('due_date',formData.due_date)
                    formdata.append('upload_file',formData.attachment_url)

                    // Logging the FormData contents
            // for (let [key, value] of formdata.entries()) {
            //     console.log(`${key}:`, value);
            //  }

             const response = await fetch(`${process.env.REACT_APP_BASE_URL}internal_tasks/add`,{
              method: 'POST',
              headers: {
                'x-auth-token' : auth_token
              },
              body: formdata
            })

            const res_data = await response.json()
            //console.log('res_data:',res_data)
            if(res_data.success)
            {
              setFormData({
                subject: '',
                due_date: '',
                priority: '',
                assigned_to: '',
                attachment_url: '',
                desc: ''
               })
            
               props.setToast_show(true)
               props.setApi_del_msg('Added Successfully')
               props.setColor('green')
               props.onHide()
            }
            else
            {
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
                  subject,
                  due_date,
                  priority,
                  assigned_to,
                  attachment_url,
                  desc
                 } = {...formData}

                 const newErrors = {}
         
                 if(subject === '') {newErrors.subject = 'Please enter the title'}
        
                 if(due_date === '') {newErrors.due_date = 'Please select the due date'}
        
                 if(priority === '') {newErrors.priority = 'Please select the priority'}
    
                 if(assigned_to === '') {newErrors.assigned_to = 'Please select assigned to'}
    
                 if(attachment_url === '') {newErrors.attachment_url = 'Please enter the attachment url'}
    
                 if(desc === '') {newErrors.desc = 'Please enter the description'}
    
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
            

              //Other Document
                 const attachment_documentRef = useRef()
                
             
                 const handleButtonClick = (name) => 
                 {
                  attachment_documentRef.current.click(); // Triggers the file input click
                 };

    //Get User
    
        const [user,setUser] = useState([])
        useEffect(()=>{
    
            getUser()
        },[])
       const getUser = async() =>
       {
        try
        {
          const res_data = await GetUserList(auth_token);
          //console.log('user list:',res_data)
          if(res_data.status === '1')
            {
              setUser(res_data.data)
            }
            else 
            {
              setUser([])
            }
        }
        catch(error)
        {
           console.error('API error:',error)
        }
       }

       //Priority
       const  priority_arr = PMSPriority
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
         Add Task
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    {/* Title */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Title <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='subject'
                       placeholder='Enter Subject'
                       className={styles.add_form_input}
                       value={formData.subject}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.subject}/>
         <Form.Control.Feedback type='invalid'>
             {errors.subject}
         </Form.Control.Feedback>
       </Form.Group>

     {/* Due Date */}
     <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Due Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       min={new Date().toISOString().split("T")[0]}
                       name='due_date'
                       className={styles.add_form_input}
                       value={formData.due_date}
                       style={{ color: formData.due_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.due_date === "" ? "13px" : "16px",
                        fontWeight: formData.due_date === "" ? "300px" : "400",  }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.due_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.due_date}
         </Form.Control.Feedback>
       </Form.Group>

     {/* Priority */}
     <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Priority <span>*</span>
         </Form.Label>
         <Form.Select name='priority'
                      className={styles.add_form_input}
                      value={formData.priority}
                      style={{ color: formData.priority === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.priority === "" ? "13px" : "16px",
                        fontWeight: formData.priority === "" ? "300px" : "400", }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.priority}>
                     <option value='' disabled>Select</option>
                     {
                      priority_arr.length !== 0 ?
                      priority_arr.map((val,index)=>{
                        return <option value={val.value} key={index}>{val.name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.priority}
         </Form.Control.Feedback>
       </Form.Group>

      
      {/* Assigned To*/}
      <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Assigned to <span>*</span>
         </Form.Label>
         <Form.Select name='assigned_to'
                      className={styles.add_form_input}
                      value={formData.assigned_to}
                      style={{ color: formData.assigned_to === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.assigned_to === "" ? "13px" : "16px",
                        fontWeight: formData.assigned_to === "" ? "300px" : "400", }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.assigned_to}>
                     <option value='' disabled>Select</option>
                     {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.assigned_to}
         </Form.Control.Feedback>
       </Form.Group>
     

        {/* Attachment URL  */}
        <Form.Group className={styles.add_form_grp}>
              <Form.Label className={styles.add_form_label}>
              Attachment URL <span>*</span>
               </Form.Label>
                  <div className={styles.upload_doc_div}
                        style={{borderColor: errors.attachment_url !== '' ? '#dc3545' : '#DCE0E4',
                           color: errors.attachment_url !== '' ? '#dc3545' : '#2D2E2E'
                   }}
                   onClick={()=>handleButtonClick()}>
                      {
                           formData.attachment_url === '' ?
                           <><span>Upload here</span> <FiUpload/></> :
                           formData.attachment_url.name
                       }
                  </div>
               <input
                       type="file"
                       accept="image/*,application/pdf"
                       name='attachment_url'
                       ref={attachment_documentRef}
                       style={{ display: 'none' }}
                       onChange={(e)=>handleChange(e)}
               />
               {
                   errors.attachment_url !== '' &&
                   <p className='error_form_msg'>
                       {errors.attachment_url}
                   </p>
               }
               </Form.Group>

         {/* Description */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Description <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={3}
                       name='desc'
                       placeholder='Enter Description'
                       className={`${styles.add_form_input} h-100`}
                       value={formData.desc}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.desc}/>
         <Form.Control.Feedback type='invalid'>
             {errors.desc}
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
                          <ClearCreateTaskData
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

export default CreateTask
