import React, { useEffect, useRef,useState } from 'react'
//Css
import styles from '../../SuperAdmin/styles/PMS/TaskDetails.module.css'
import AddParent from './AddParent'
import AddIssueType from './AddIssueType'
import { Col, Form, Row } from 'react-bootstrap'



//Editor
import JoditEditor from 'jodit-react';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
//Icons
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound'
import EditTask from './EditTask'
import SubTaskTab from './TaskTabContent/SubTaskTab'
import AttachmentTab from './TaskTabContent/AttachmentTab'
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast'
import CommentTab from './TaskTabContent/CommentTab'
import Loader from '../../CommonComponents/Loader'
import { format } from 'date-fns'
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter'
import { PMSPriority } from '../../CommonData/PMSPriority'
import { GetUserList } from '../../CommonFunctions/GetUserList'
import { GetProjTaskDetails } from './APIDetails/GetProjTaskDetails'
import { useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import UpdateStatusTask from './UpdateStatusTask'
import { PMSTaskStatus } from '../../CommonData/PMSTaskStatus'

function TaskDetail() {

  //API Details
  const [editModal,setEditModal] = useState(false)
  const [status_modal,setStatus_modal] = useState(false)
  const [task_id,setTask_id] = useState()
  const navigate = useNavigate()

  const location = useLocation()
  useEffect(()=>{
   if(location.state !== null)
   {
    const {taskId} = location.state
    if(taskId !== '')
    {
      setTask_id(taskId)
      getTaskdetails(taskId)
    }
    else
    {
      navigate('/project-details')
    }
   }
  },[location,editModal,status_modal])
  
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const [detail_data,setDetail_data] = useState({})
  const [loading,setLoading] = useState(false)
  const getTaskdetails = async(id) =>
  {
      try
      {
         const res_data = await GetProjTaskDetails(id,auth_token)
              //console.log('res_data_details:',res_data)
              if(res_data.status === '1')
              {
                 setDetail_data(res_data.data)
                 setLoading(true)
              }
              else
              {
                setDetail_data({})
              }
      }
      catch(error)
      {
        console.error('Api error:',error)
      }
  }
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
    //  const [task_name_check,setTask_name_check] = useState(true)
    // const [task_name,setTask_name] = useState('Design Changed using react js')
    // const [errors,setErrors] = useState({task_names: ''})
    

      // OnChange
      // const handleChange = (e) =>
      //   {
      //      const {name,value} = e.target
      //      setTask_name(value) 
    
      //       //Clearing errors
      //       if(!!errors[name])
      //       {
      //           setErrors({
      //               ...errors,
      //               [name]: ''
      //           })
      //       }
      //   }
        // End of OnChange
    
        //On Submit
        // const handleEnter = (e) =>
        // {
        //     if (!e || !e.key) return; // Ensure the event object exists
        //     if (e.key === "Enter") 
        //     {
        //         e.preventDefault(); // Prevents form submission if inside a form
        //         const formerrors = validate()
        //         if(Object.keys(formerrors).length > 0)
        //         {
        //          setErrors(formerrors)
        //         }
        //        else
        //        {
        //         setTask_name_check(true)
        //        }
        //     }
           
        // }
    
        // //Validate
        // const validate = () =>
        // {
    
        //     const newErrors = {}
    
        //     if(task_name === '') {newErrors.task_names = 'Please enter the task name'}
   
        //     return newErrors
    
        // }

//Text Editor 
//     const [content, setContent] = useState(); // State to store editor content
// const modal_editor = useRef(null);

// const modal_config = {
// readonly: false,
// uploader: {
// insertImageAsBase64URI: true
// },
// buttons: [
// 'source', '|',
// 'bold', 'italic', 'underline', '|',
// 'ul', 'ol', '|',
// 'outdent', 'indent', '|',
// 'font', 'fontsize', 'brush', 'paragraph', '|',
// 'image', 'link', '|',
// 'align', 'undo', 'redo', '|',
// ],
// toolbarAdaptive: false, // Disable adaptive behavior
// removeButtons: ['table', 'file', 'video', 'preview','print','fullsize', 'eraser','speechRecognize'], // Removes additional unwanted buttons
// events: {
// afterInit: (editorInstance) => {
//   modal_editor.current = editorInstance;

//   // Custom button logic
//   editorInstance.registerButton({
//     exec: (editor) => {
//       const selectedImage = editor.selection.current();
//       if (selectedImage && selectedImage.nodeName === 'IMG') {
//         const fileInput = document.createElement('input');
//         fileInput.type = 'file';
//         fileInput.accept = 'image/*';
//         fileInput.onchange = (e) => {
//           const file = e.target.files[0];
//           if (file) {
//             const reader = new FileReader();
//             reader.onload = (e) => {
//               selectedImage.src = e.target.result;
//             };
//             reader.readAsDataURL(file);
//           }
//         };
//         fileInput.click();
//       } else {
//         alert('Please select an image to replace.');
//       }
//     }
//   });
// }
// }
// };


  //Toast
  
  const [toast_show,setToast_show] = useState(false)
      const [toast_msg,setToast_msg] = useState('') 
      const [color,setColor] = useState('')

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

      //Assigned task
      const getAssigned_fun = (id) =>
      {
        if(user.length !== 0)
        {
          const result = user.filter((val)=>val.id === id)
          if(result.length !== 0)
          {
            return result[0].first_name
          }
          else
          {
            return ''
          }
        }
      }

      //Priority
            const priority_arr = PMSPriority
            const getpriority = (id) =>
            {
              if(priority_arr.length !== 0)
              {
                const result = priority_arr.filter((val)=>val.value === id)
                if(result.length !== 0)
                {
                  return result[0].name
                }
                else
                {
                  return ''
                }
              }
            }

    //Status
      const status_arr = PMSTaskStatus
    
      const get_satus = (id) =>
      {
         if(status_arr.length !== 0)
         {
          const result = status_arr.filter((val)=>val.value === id)
    
          if(result.length !== 0)
          {
            return result[0].name
          }
          else
          {
            return result[0].name
          }
         }
      }
      //Tabs
             const [activeKey, setActiveKey] = useState('sub_task');
  return (
    <>

    {
      loading ?
      <>
      {
      Object.keys(detail_data || {}).length > 0 &&
      <>
      <div className={styles.pms_task_detial_main_div}>
         {/* Add Parent and Add Parent Task*/}
    {/* <div className={styles.pms_task_top_bar_main_div}>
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

    <button className={styles.top_bar_edit_btn}
                    onClick={()=> setEditModal(true)}>
      Edit
    </button>
    </div> */}
    {/* End of Add Parent and Add Parent Task */}

    {/* Details */}
    {/* <Form.Control type='text'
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
    } */}
   
   <div className={styles.pms_task_top_bar_main_div}>
    <p className={`${styles.pms_task_detail_name} mb-0`}>
    {detail_data.title ? detail_data.title : '-'}
    </p>
      <div className={`${styles.detail_top_bar} d-flex gap-2`}>
              {/* Update Status */}
                 <button className={`${styles.top_bar_edit_btn} ${styles.top_bar_status_btn}`}
                          onClick={()=>setStatus_modal(true)}>
                    Update Status
                  </button>
      
            {/* Edit */}
            <button className={styles.top_bar_edit_btn}
                          onClick={()=> setEditModal(true)}>
            Edit Task
          </button>
          </div>
    </div>
    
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
                               backgroundColor: '#FCF4D9',
                               cursor: 'pointer'}}
                               onClick={()=>setStatus_modal(true)}>
                     {detail_data.status ? get_satus(detail_data.status) : '-'}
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
                    <p className={styles.task_detail_content}>
                     {detail_data.assigned_to ? getAssigned_fun(detail_data.assigned_to) : '-'}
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
                    {detail_data.due_date ? format(new Date(detail_data.due_date),'MMMM d, yyyy') : '-'}
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Estimated Hours
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    {detail_data.estimated_hours ? detail_data.estimated_hours : '-'}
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
                    <p className={styles.task_detail_content}>
                    {detail_data.priority ? getpriority(detail_data.priority) : '-'}
                    </p>
                    </Col>
                 </Row>
    </div>
     {/* End of Info Status,assigned,start,due,prority */}

     {/* Editor */}
     {/* <div className='mt-4'>
     <JoditEditor
      ref={modal_editor}
      value={content}
      config={modal_config}/>
      </div> */}

      {/* Tabs */}
       <Tabs
      defaultActiveKey={activeKey}
       onSelect={(k) => setActiveKey(k)}
      className={`${styles.dash_tab} mt-4`}
    >
      <Tab eventKey="sub_task" title="Subtasks">
        {
          activeKey === 'sub_task' && 
      <div className={styles.tab_content_main_div}>
        <SubTaskTab setToast_show={setToast_show} setToast_msg={setToast_msg} setColor={setColor} task_id={task_id}/>
        </div>
        }
      </Tab>
      <Tab eventKey="attachments" title="Attachments">
         {
          activeKey === 'attachments' && 
        <div className={styles.tab_content_main_div}>
       <AttachmentTab setToast_show={setToast_show} setToast_msg={setToast_msg} setColor={setColor} task_id={task_id}/>
       </div>
       }
      </Tab>
      <Tab eventKey="comments" title="Comments">
         {
          activeKey === 'comments' && 
      <div className={styles.tab_content_main_div}>
      <CommentTab setToast_show={setToast_show} setToast_msg={setToast_msg} setColor={setColor} task_id={task_id}/>
      </div>
      }
      </Tab>
    </Tabs>
      
      </div>
      {/* Main div end */}

      

      {/* Modal */}
      {/* {
        add_parent_modal &&
      <AddParent
      show={add_parent_modal}
      onHide={()=>setAdd_parent_modal(false)}
      />
    }
     
     {
      add_issue_modal &&
       <AddIssueType
      show={add_issue_modal}
      onHide={()=>setAdd_issue_modal(false)}
      />
    } */}

     {
      editModal &&
       <EditTask
     show={editModal}
     onHide={()=>setEditModal(false)}
     task_id={task_id}
     setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
    }

    {
          status_modal &&
          <UpdateStatusTask
          show={status_modal}
          onHide={()=>setStatus_modal(false)}
          task_id={task_id}
          setToast_show={setToast_show}
          setApi_del_msg={setToast_msg}
          setColor={setColor}/>
        }

    {
          toast_show &&
          <MessageToast
          show={toast_show}
          setShow={setToast_show}
          api_msg={toast_msg}
        color={color}/>
        }
        </>
}
        </>
        :
        <Loader/>
      }
    </>
  )
}

export default TaskDetail
