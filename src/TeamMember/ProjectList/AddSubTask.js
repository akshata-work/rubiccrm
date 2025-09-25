import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';

//Editor
import JoditEditor from 'jodit-react';
import Select from 'react-select';
import AddParent from './AddParent';
import AddParentTask from './AddParentTask';
import { useSelector } from 'react-redux';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { PMSPriority } from '../../CommonData/PMSPriority';
import ClearSubTaskDataModal from './ClearSubTaskDataModal';
import button_loader from '../../assets/button_loader.gif'

function AddSubTask(props) {
     //FormData
     const [formData,setFormData] = useState({
      task_title: '',
      assigned_to: '',
      priority: '',
      due_date: '',
      estimated_hours: '',
      description: ''
     })


 
     const [errors,setErrors] = useState({})
 
 
     // OnChange
     const [clear_check,setClear_check] = useState(true)
     const handleChange = (e) =>
     {
      
        const {name,value} = e.target
        setClear_check(value !== '' ? false : true)
        const newData = {...formData}
        
        if(name === 'estimated_hours')
        {
          const val = value.replace(/[^0-9.]/g, "")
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
                 [name]: ''
             })
         }
     }
     // End of OnChange
 
     //On Submit
      const auth_token = useSelector((state)=>state.crm_authData.token)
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
                      title: formData.task_title,
                      description: formData.description,
                      priority: formData.priority,
                      assigned_to: formData.assigned_to,
                      due_date: formData.due_date,
                      estimated_hours: formData.estimated_hours,
                      status: 1
                  }
                  //console.log('res_body:',res_body)

                  const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/tasks/${props.task_id}/subtasks`,{
                    method: 'POST',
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
                    description: ''
                   })
                    setSave_check(false)
                   props.setToast_show(true)
                   props.setToast_msg(res_data.message)
                   props.setColor('green')
                   props.onHide()
                }
                else
                {
                  setSave_check(false)
                  props.setToast_show(true)
                  props.setToast_msg(res_data.message)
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
          task_title,
          assigned_to,
          priority,
          due_date,
          estimated_hours,
          description
         } = {...formData}
 
         const newErrors = {}

         if(task_title === '') {newErrors.task_title = 'Please enter the task title'}

         if(assigned_to === '') {newErrors.assigned_to = 'Please enter the assigned to'}


         if(priority === '') {newErrors.priority = 'Please select the priority'}


         if(due_date === '') {newErrors.due_date = 'Please select the due date'}

         if(estimated_hours === '') {newErrors.estimated_hours = 'Please enter the estimated hours'}

         if(description === '') {newErrors.description = 'Please enter the description'}
         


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

//List of users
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
    const priority = PMSPriority
   

//Parent
const add_parent_btn_ref = useRef(null)
const add_parent_option_btn_ref = useRef(null)
const [add_parent,setAdd_parent] = useState(false)

//Issue Type
const add_parent_task_btn_ref = useRef(null)
const add_parent_task_option_btn_ref = useRef(null)
const [add_parent_task,setAdd_parent_task] = useState(false)

const parent_option_fun = () =>
{
    add_parent_option_btn_ref.current.classList.toggle(styles.pms_add_parent_option_div_display)
    setAdd_parent(!add_parent)
    setAdd_parent_task(false)
}

const handleOnclickOutsideParent = (event) =>
    {
     if(
        add_parent_btn_ref.current && !add_parent_btn_ref.current.contains(event.target) &&
        add_parent_option_btn_ref.current && !add_parent_option_btn_ref.current.contains(event.target)
     )
     {
        add_parent_option_btn_ref.current.classList.remove(styles.pms_add_parent_option_div_display)
     }
    }
 
    useEffect(()=>{
     if(add_parent || add_parent_task)
     {  
            document.addEventListener('mousedown',handleOnclickOutsideParent)
     }
     else if(add_parent_task)
        {
            document.addEventListener('mousedown',handleOnclickOutsideParentTask)
        }
     else
     {
            document.addEventListener('mousedown',handleOnclickOutsideParent)
            document.addEventListener('mousedown',handleOnclickOutsideParentTask)
     }
    },[add_parent,add_parent_task])
   
    //Issue Type
    const parent_task_option_fun = () =>
    {
        add_parent_task_option_btn_ref.current.classList.toggle(styles.pms_add_parent_task_option_div_display)
        setAdd_parent(false)
        setAdd_parent_task(!add_parent_task)
    }
        
    const handleOnclickOutsideParentTask = (event) =>
    {
        if(
            add_parent_task_btn_ref.current && !add_parent_task_btn_ref.current.contains(event.target) &&
            add_parent_task_option_btn_ref.current && !add_parent_task_option_btn_ref.current.contains(event.target)
        )
        {
            add_parent_task_option_btn_ref.current.classList.remove(styles.pms_add_parent_task_option_div_display)
        }
    }
    //Parent Modal
    const [add_parent_modal,setAdd_parent_modal] = useState(false)
    const add_parent_fun = () =>
    {
        setAdd_parent_modal(true);
        //props.onHide()  //if we hide than the trigger evet is lost
    }

     //Issue Modal
     const [add_parent_task_modal,setAdd_parent_task_modal] = useState(false)
     const add_parent_task_fun = () =>
     {
         setAdd_parent_task_modal(true);
         //props.onHide()
     }
  return (
    <>
    <Modal
   {...props}
   size="lg"
   aria-labelledby="contained-modal-title-vcenter"
   centered
   className={styles.timeline_modal}>
   <Modal.Header className='d-flex justify-content-between align-items-center'>
    <p className={styles.timeline_modal_title}>
         Add Subtask
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>

    {/* Add Parent and Add Parent Task*/}
    {/* <div className='d-flex gap-4 align-items-center'>
    <div className={styles.pms_add_parent_task_main_div}>
      <button className={styles.add_parent_task_btn}
              onClick={()=>parent_option_fun()}
              ref={add_parent_btn_ref}>
         + Add Parent
      </button>

      <div className={styles.pms_add_parent_task_option_div} ref={add_parent_option_btn_ref}>
         <button className={styles.add_parent_task_btn}
                 onClick={() => add_parent_fun()}>
            Parent1
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_fun()}>
            Parent2
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_fun()}>
            Parent3
         </button>

      </div>
    </div>
    <div className={styles.pms_add_parent_task_main_div}>
      <button className={styles.add_parent_task_btn}
              onClick={()=>parent_task_option_fun()}
              ref={add_parent_task_btn_ref}>
         + Add Parent Task
      </button>

      <div className={styles.pms_add_parent_task_option_div} ref={add_parent_task_option_btn_ref}>
         <button className={styles.add_parent_task_btn}
                 onClick={() => add_parent_task_fun()}>
            Parent Task1
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_task_fun()}>
            Parent Task2
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_task_fun()}>
            Parent Task3
         </button>

      </div>
    </div>
    </div> */}
    {/* End of Add Parent and Add Parent Task */}

     {/* Task Title */}
     <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Task Title <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='task_title'
                       placeholder='Enter task title'
                       className={styles.add_form_input}
                       value={formData.task_title}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.task_title}/>
         <Form.Control.Feedback type='invalid'>
             {errors.task_title}
         </Form.Control.Feedback>
       </Form.Group>
       

     <Row>
        <Col md={6}>
          {/* Assigned To */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Assigned To <span>*</span>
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
        </Col>

        <Col md={6}>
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
                      priority.length !== 0 ?
                      priority.map((val,index)=>{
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
        </Col>

       </Row>

       <Row>
        <Col md={6}>
          {/* Due date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Due Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='due_date'
                       min={new Date().toISOString().split("T")[0]}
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
        </Col>

        <Col md={6}>
        {/* Estimated Hours */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Estimated Hours <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='estimated_hours'
                       placeholder='Enter estimated hours'
                       className={styles.add_form_input}
                       value={formData.estimated_hours}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.estimated_hours}/>
         <Form.Control.Feedback type='invalid'>
             {errors.estimated_hours}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>
       </Row>

       
      
       {/* Description */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
          Description <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={3}
                       name='description'
                       placeholder='Enter description'
                       className={`${styles.add_form_input} h-auto`}
                       value={formData.description}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.description}/>
         <Form.Control.Feedback type='invalid'>
             {errors.description}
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
           <ClearSubTaskDataModal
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


 {/* Modal */}
 {/* <AddParent
 show={add_parent_modal}
 onHide={()=>setAdd_parent_modal(false)}
 />

 <AddParentTask
 show={add_parent_task_modal}
 onHide={()=>setAdd_parent_task_modal(false)}
 /> */}
 </>
  )
}

export default AddSubTask
