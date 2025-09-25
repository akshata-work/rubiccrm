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

function EditSubTask(props) {
    //FormData
         const [formData,setFormData] = useState({
            task_title: '',
            owner: '',
            status: '',
            priority: '',
            tag: '',
            starting_date: '',
            due_date: '',
            working_hours: ''
         })
    
          const [selectedOptions, setSelectedOptions] = useState([]);
          const service_data = [
                { value: 'vikash kumar', label: 'Vikash Kumar' },
                { value: 'preeti savant', label: 'Preeti savant' },
                { value: 'amit', label: 'Amit' },
           ];
    
          //Editor
         const [content, setContent] = useState(); // State to store editor content
     
         const [errors,setErrors] = useState({
            task_title: '',
            owner: '',
            status: '',
            priority: '',
            tag: '',
            starting_date: '',
            due_date: '',
            working_hours: '',
            assigned_to: '',//multiselect
            content_info: '',//Editor
         })
     
     
         // OnChange
         const handleChange = (e) =>
         {
            const {name,value} = e.target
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
         const handleSubmit = (e) =>
         {
            e.preventDefault()
            const formerrors = validate()
            //Contents
            const contents = modal_editor.current?.value;
    
            if(Object.keys(formerrors).length > 0)
            {
             setErrors(formerrors)
            }
            else
            {
    
              //Clearing assignedto
              setErrors({
                ...errors,
                content_info: '',
                assigned_to: ''
              })
    
              //setContent(contents) //when doing api intgrtion
    
             setFormData({
                task_title: '',
                owner: '',
                status: '',
                priority: '',
                tag: '',
                starting_date: '',
                due_date: '',
                working_hours: '',
             })
    
             //Editor
             setContent('<p><br></p>')
    
             //Clearing assigned to
             setSelectedOptions([])
     
             props.onHide()
             
    
            }
         }
     
         //Validate
         const validate = () =>
         {
             const {
                task_title,
                owner,
                status,
                priority,
                tag,
                starting_date,
                due_date,
                working_hours,
             } = {...formData}
     
             const newErrors = {}
    
             const contents = modal_editor.current?.value;
    
             if(task_title === '') {newErrors.task_title = 'Please enter the task title'}
    
             if(owner === '') {newErrors.owner = 'Please enter the owner'}
    
             if(status === '') {newErrors.status = 'Please select the status'}
    
             if(priority === '') {newErrors.priority = 'Please select the priority'}
    
             if(tag === '') {newErrors.tag = 'Please enter the tag'}
    
             if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}
    
             if(due_date === '') {newErrors.due_date = 'Please select the due date'}
    
             if(working_hours === '') {newErrors.working_hours = 'Please enter the working hours'}
             
             //Editor
             if(contents === '<p><br></p>') 
              {
                newErrors.content_info = 'Please enter the content'
              }
    
            //Assigned to
            if(selectedOptions.length === 0)
            {
                newErrors.assigned_to = 'Please select assigned to'
            }
    
             return newErrors
     
         }
     
         //Close
         const close_fun = () => 
         {
             setFormData({
                task_title: '',
                owner: '',
                status: '',
                priority: '',
                tag: '',
                starting_date: '',
                due_date: '',
                working_hours: ''
             })
             
            //Editor
            setContent('<p><br></p>')
    
            //Assigned to
            setSelectedOptions([])
    
             setErrors({
                task_title: '',
                owner: '',
                status: '',
                priority: '',
                tag: '',
                starting_date: '',
                due_date: '',
                working_hours: '',
                assigned_to: '',//multiselect
                content_info: '',//Editor
             })
             props.onHide()
         }

    //Text Editor 
const modal_editor = useRef(null);

const modal_config = {
readonly: false,
uploader: {
insertImageAsBase64URI: true
},
buttons: [
'source', '|',
'bold', 'italic', 'underline', '|',
'ul', 'ol', '|',
'outdent', 'indent', '|',
'font', 'fontsize', 'brush', 'paragraph', '|',
'image', 'link', '|',
'align', 'undo', 'redo', '|',
],
toolbarAdaptive: false, // Disable adaptive behavior
removeButtons: ['table', 'file', 'video', 'preview','print','fullsize', 'eraser','speechRecognize'], // Removes additional unwanted buttons
events: {
afterInit: (editorInstance) => {
  modal_editor.current = editorInstance;

  // Custom button logic
  editorInstance.registerButton({
    exec: (editor) => {
      const selectedImage = editor.selection.current();
      if (selectedImage && selectedImage.nodeName === 'IMG') {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.onchange = (e) => {
          const file = e.target.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
              selectedImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
          }
        };
        fileInput.click();
      } else {
        alert('Please select an image to replace.');
      }
    }
  });
}
}
};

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
        //props.onHide()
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
         Edit Task Information
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>

    {/* Add Parent and Add Parent Task*/}
    <div className='d-flex gap-4 align-items-center'>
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
    </div>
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
        <Col md={4}>
          {/* Owner */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Owner <span>*</span>
         </Form.Label>
         <Form.Select name='owner'
                      className={styles.add_form_input}
                      value={formData.owner}
                      style={{ color: formData.owner === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.owner === "" ? "13px" : "16px",
                        fontWeight: formData.owner === "" ? "300px" : "400", }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.owner}>
                     <option value='' disabled>Select</option>
                     <option value='Vikash Kumar'>Vikash Kumar</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.owner}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={8}>
         {/* Assigned */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Assigned <span>*</span>
         </Form.Label>
         <Select
                isMulti
                options={service_data}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={errors.assigned_to !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }/>

          {
            errors.assigned_to !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.assigned_to}
            </p>
          }
       </Form.Group>
        </Col>

       </Row>

       <Row>
        <Col md={4}>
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
                        fontWeight: formData.status === "" ? "300px" : "400",  }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.status}>
                     <option value='' disabled>Select</option>
                     <option value='Open'>Open</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.status}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={4}>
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
                     <option value='None'>None</option>
                     <option value='' disabled>0 Data</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.priority}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={4}>
         {/* Tag */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Tag <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='tag'
                       className={styles.add_form_input}
                       value={formData.tag}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.tag}/>
         <Form.Control.Feedback type='invalid'>
             {errors.tag}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>
       </Row>

       <Row>
        <Col md={4}>
        {/* Starting Date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Starting Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='starting_date'
                       min={new Date().toISOString().split("T")[0]}
                       className={styles.add_form_input}
                       value={formData.starting_date}
                       style={{ color: formData.starting_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.starting_date === "" ? "13px" : "16px",
                        fontWeight: formData.starting_date === "" ? "300px" : "400",  }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.starting_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.starting_date}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={4}>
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
                        fontWeight: formData.due_date === "" ? "300px" : "400", }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.due_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.due_date}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={4}>
         {/* Working Hours */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Working Hours <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='working_hours'
                       className={styles.add_form_input}
                       value={formData.working_hours}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.working_hours}/>
         <Form.Control.Feedback type='invalid'>
             {errors.working_hours}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>
       </Row>
      
      {/* Editor */}
       <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Description <span>*</span>
         </Form.Label>
       <JoditEditor
      ref={modal_editor}
      value={content}
      config={modal_config}/>

      {
        errors.content_info !== '' &&
        <p className='error_form_msg'>
        {errors.content_info}
       </p>
      }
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

 {/* {console.log('formData:',formData)} */}
 {/* {console.log('content:', content)} */}
 {/* {console.log('errors:', errors)} */}

 {/* Modal */}
 <AddParent
 show={add_parent_modal}
 onHide={()=>setAdd_parent_modal(false)}
 />

 <AddParentTask
 show={add_parent_task_modal}
 onHide={()=>setAdd_parent_task_modal(false)}
 />
 </>
  )
}

export default EditSubTask
