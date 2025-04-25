import React, { useEffect, useRef,useState } from 'react'
//Css
import styles from '../../SuperAdmin/styles/PMS/TaskDetails.module.css'
import AddParent from './AddParent'
import AddIssueType from './AddIssueType'
import { Col, Form, Row } from 'react-bootstrap'

//Icons
import { GoDotFill } from "react-icons/go";

//Editor
import JoditEditor from 'jodit-react';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
//Icons
import { IoTriangleSharp } from "react-icons/io5";
import { MdOutlineModeEdit } from "react-icons/md";
import { MdOutlineDelete } from "react-icons/md";
import { RxDragHandleDots2 } from "react-icons/rx";
import AddSubTask from './AddSubTask'
import EditSubTask from './EditSubTask'
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound'
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";

function TaskDetail() {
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
        
    }

     //Issue Modal
     const [add_issue_modal,setAdd_issue_modal] = useState(false)
     const add_parent_task_fun = () =>
     {
        setAdd_issue_modal(true);
        
     }

     //Name
     const [task_name_check,setTask_name_check] = useState(true)
    const [task_name,setTask_name] = useState('Design Changed using react js')
    const [errors,setErrors] = useState({task_names: ''})
    

      // OnChange
      const handleChange = (e) =>
        {
           const {name,value} = e.target
           setTask_name(value) 
    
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
        const handleEnter = (e) =>
        {
            if (!e || !e.key) return; // Ensure the event object exists
            if (e.key === "Enter") 
            {
                e.preventDefault(); // Prevents form submission if inside a form
                const formerrors = validate()
                if(Object.keys(formerrors).length > 0)
                {
                 setErrors(formerrors)
                }
               else
               {
                setTask_name_check(true)
               }
            }
           
        }
    
        //Validate
        const validate = () =>
        {
    
            const newErrors = {}
    
            if(task_name === '') {newErrors.task_names = 'Please enter the task name'}
   
            return newErrors
    
        }

//Text Editor 
    const [content, setContent] = useState(); // State to store editor content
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

//Tabs
 const [addSubTask,setAddSubTask] = useState(false)
   const [editSubTask,setEditSubTask] = useState(false)

   //Open the subtask
   const open_ref = useRef([])
   const [open_id,setOpen_id] = useState(null)
   const open_subtask_fun = (id) =>
   {
     if(open_id === id)
     {
      open_ref.current[id].classList.remove(styles.active_subtask)
      setOpen_id(null)
     }
     else
     {
      //Clearing the opened drp
      open_ref.current.forEach((el)=>{
        if(el)
        {
          el.classList.remove(styles.active_subtask)
        }
      })

      open_ref.current[id].classList.add(styles.active_subtask)
      setOpen_id(id)
     }
   }
     //Add Sub Task
     const add_sub_task_fun = () =>
        {
         setAddSubTask(true)
        }
     
        //Edit Sub Task
        const edit_sub_task_fun = () =>
         {
          setEditSubTask(true)
         }
  return (
    <>
      <div className={styles.pms_task_detial_main_div}>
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
         + Add Issue Type
      </button>

      <div className={styles.pms_add_parent_task_option_div} ref={add_parent_task_option_btn_ref}>
         <button className={styles.add_parent_task_btn}
                 onClick={() => add_parent_task_fun()}>
            Issue1
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_task_fun()}>
            Issue2
         </button>

         <button className={styles.add_parent_task_btn}
                  onClick={() => add_parent_task_fun()}>
            Issue3
         </button>

      </div>
    </div>
    </div>
    {/* End of Add Parent and Add Parent Task */}

    {/* Details */}
    <Form.Control type='text'
                  name='task_names'
                    value={task_name}
                    className={styles.pms_task_detail_name}
                    readOnly={task_name_check}
                    onFocus={()=>setTask_name_check(false)}
                    onKeyDown={(e)=>handleEnter(e)}
                    onBlur={() => setTask_name_check(true)}
                    onChange={(e)=>handleChange(e)}
                    onMouseDown={(e) => {
                        if (task_name_check) {
                          e.preventDefault(); // Prevents losing focus
                          setTask_name_check(false); // Makes input editable
                        }
                      }}
                      style={{
                             backgroundColor: task_name_check ? 'transparent' : '#FFFFFF',
                             borderColor:  task_name_check ? 'transparent' : '#DCE0E4'}}/>
    {
        errors.task_names !== '' && !task_name_check &&
        <p className='error_form_msg'>
            {errors.task_names}
        </p>
    }
    
    {/* Info Status,assigned,start,due,prority */}
    <div className='mt-4'>
    <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Status
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_info_status_prority}
                       style={{color: '#D7A70F',
                               backgroundColor: '#FCF4D9'}}>
                    In Progress
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Assigned To
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <div className={styles.task_detail_assigned_to_div}>
                    <p className={styles.task_detail_info_assigned}>
                    Dea Ananda
                    </p>

                    <p className={styles.task_detail_info_assigned}>
                    Akmal Nasrulloh
                    </p>
                    </div>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Start Date
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    January 8, 2024
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Due Date
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    January 13, 2024
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Priority
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <Form.Select name='pitched' className={styles.detials_drp}>
             <option value='' disabled>Select</option>
             <option value='low'>High</option>
             </Form.Select>
                    </Col>
                 </Row>
    </div>
     {/* End of Info Status,assigned,start,due,prority */}

     {/* Editor */}
     <div className='mt-4'>
     <JoditEditor
      ref={modal_editor}
      value={content}
      config={modal_config}/>
      </div>

      {/* Tabs */}
      <Tabs
      defaultActiveKey="sub_task"
      className={`${styles.dash_tab} mt-4`}
    >
      <Tab eventKey="sub_task" title="Subtasks">
        <div className={styles.task_detail_tab_content_main_div}>
          {/* Sub  Task 1 */}
          <div className='mt-3'>
         <div className='d-flex justify-content-between align-items-center'>
          <div className='d-flex gap-2 align-items-center'>
            <IoTriangleSharp className={styles.task_detail_tab_icon} onClick={() => open_subtask_fun(1)}/>
            <p className={styles.task_detail_tab_content_title}>
                Subtask
            </p>

            <p className={styles.task_detail_tab_content_count}>
            12/25
            </p>
          </div>

          <button className={styles.task_detail_tab_content_add_btn}
                  onClick={()=>add_sub_task_fun()}>
            + Add Subtask
          </button>
         </div>

         {/* Content */}
        <div className={styles.task_tab_subtask_div}
             ref={(el)=>open_ref.current[1]=el}>
            {/* Div 1 */}
            <div className={styles.task_tab_subtask_check_div}
                 >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              1. Pagination
            </p>
            
           
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}>
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              2. Accordian
            </p>
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  // onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  // onMouseLeave={()=>setHover_display({id: null,text: false})}
                  // onTouchStart={()=>setHover_display({id: 3,text: true})}
                  >
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              3. Accordian
            </p>
            
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              4. Accordian
            </p>
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              5. Accordian
            </p>
              
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>


         </div>
         </div>

         {/* Sub  Task 2 */}
         <div className='mt-3'>
         <div className='d-flex justify-content-between align-items-center'>
          <div className='d-flex gap-2 align-items-center'>
            <IoTriangleSharp className={styles.task_detail_tab_icon} onClick={() => open_subtask_fun(2)}/>
            <p className={styles.task_detail_tab_content_title}>
                Subtask
            </p>

            <p className={styles.task_detail_tab_content_count}>
            12/25
            </p>
          </div>

          <button className={styles.task_detail_tab_content_add_btn}
                  onClick={()=>add_sub_task_fun()}>
            + Add Subtask
          </button>
         </div>

         {/* Content */}
        <div className={styles.task_tab_subtask_div}
             ref={(el)=>open_ref.current[2]=el}>
            {/* Div 1 */}
            <div className={styles.task_tab_subtask_check_div}
                 >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              1. Pagination
            </p>
            
           
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}>
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              2. Accordian
            </p>
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  // onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  // onMouseLeave={()=>setHover_display({id: null,text: false})}
                  // onTouchStart={()=>setHover_display({id: 3,text: true})}
                  >
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              3. Accordian
            </p>
            
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              4. Accordian
            </p>
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
            <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
              5. Accordian
            </p>
              
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>


         </div>
         </div>
         
        </div>
      </Tab>
      <Tab eventKey="attachments" title="Attachments">
       <NoDataFound/>
      </Tab>
      <Tab eventKey="comments" title="Comments">
      <NoDataFound/>
      </Tab>
    </Tabs>
      
      </div>
      {/* Main div end */}

      

      {/* Modal */}
      <AddParent
      show={add_parent_modal}
      onHide={()=>setAdd_parent_modal(false)}
      />

       <AddIssueType
      show={add_issue_modal}
      onHide={()=>setAdd_issue_modal(false)}
      />

      <AddSubTask
      show={addSubTask}
      onHide={()=>setAddSubTask(false)}
      />

       <EditSubTask
     show={editSubTask}
     onHide={()=>setEditSubTask(false)}
     />
    </>
  )
}

export default TaskDetail
