import React, { useEffect, useRef } from 'react'

//Css
import styles from '../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';

//Editor
import { PMSPriority } from '../../CommonData/PMSPriority';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { useSelector } from 'react-redux';
import { GetProjTaskDetails } from './APIDetails/GetProjTaskDetails';
import ClearTaskDataModal from './ClearTaskDataModal';
import { PMSTaskStatus } from '../../CommonData/PMSTaskStatus';
import ClearUpdateStatusTask from './ClearUpdateStatusTask';


function UpdateStatusTask(props) {
   //FormData
     const [formData,setFormData] = useState({
        task_title: '',
      assigned_to: '',
      priority: '',
      due_date: '',
      estimated_hours: '',
      description: '',
      status: '',
     })


 
     const [errors,setErrors] = useState({})
 
     //Prefill
     useEffect(()=>{
      getTaskdetails()
     },[])

      const getTaskdetails = async() =>
       {
           try
           {
              const res_data = await GetProjTaskDetails(props.task_id,auth_token)
                   //console.log('res_data_details:',res_data)
                   if(res_data.status === '1')
                   {
                    const data = res_data.data
                      setFormData({
                         task_title: data.title ? data.title : '',
                        assigned_to: data.assigned_to ? data.assigned_to : '',
                        priority: data.priority ? data.priority : '',
                        due_date: data.due_date ? data.due_date : '',
                        estimated_hours: data.estimated_hours ? data.estimated_hours : '',
                        description: data.description ? data.description : '',
                        status: data.status ? data.status : '',
                      })
                   }
                   else
                   {
                    setFormData({
                        task_title: '',
                      assigned_to: '',
                      priority: '',
                      due_date: '',
                      estimated_hours: '',
                      description: '',
                      status: '',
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
                      title: formData.task_title,
                      description: formData.description,
                      priority: formData.priority,
                      assigned_to: formData.assigned_to,
                      due_date: formData.due_date,
                      estimated_hours: formData.estimated_hours,
                      status: formData.status === 'pending' ? 1 :
                              formData.status === 'in_progress' ? 2 : 
                              formData.status === 'completed'  ? 3 : 
                              formData.status === 'on_hold' ? 4 :''

                  }
                  //console.log('res_body:',res_body)

                  const response = await fetch(`${process.env.REACT_APP_BASE_URL}tasks/edit/${props.task_id}`,{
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
                    task_title: '',
                    assigned_to: '',
                    priority: '',
                    due_date: '',
                    estimated_hours: '',
                    description: '',
                    status: ''
                   })
                    
                   props.setToast_show(true)
                   props.setApi_del_msg(res_data.message)
                   props.setColor('green')
                   props.onHide()
                }
                else
                {
                  if(res_data.error === "Incorrect date value: 'Invalid date' for column 'due_date' at row 1")
                  {
                      props.setToast_show(true)
                      props.setApi_del_msg('Please set a due date for the task')
                      props.setColor('red')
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
    const status_arr = PMSTaskStatus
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
    Update Task Status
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
           <ClearUpdateStatusTask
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

export default UpdateStatusTask
