import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Tasks/DetailTask.module.css'

//Icons
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { HiDotsHorizontal } from "react-icons/hi";
import { IoTriangleSharp } from "react-icons/io5";
import { MdOutlineModeEdit } from "react-icons/md";
import { MdOutlineDelete } from "react-icons/md";
import { RxDragHandleDots2 } from "react-icons/rx";


import { Col, Form, Row } from 'react-bootstrap';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import ProgressBarComp from '../../SuperAdmin/CommonComponent/ProgressBarComp';
import EditTask from './EditTask';
import AddSubTask from './AddSubTask';
import EditSubTask from './EditSubTask';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { useLocation, useNavigate } from 'react-router-dom';

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import Loader from '../../CommonComponents/Loader';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import { format } from 'date-fns';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import { PMSPriority } from '../../CommonData/PMSPriority';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import GetTaskDetails from './GetTaskDetails';
import { useSelector } from 'react-redux';
import UpdateStatus from './UpdateStatus';
import { InternalTaskStatus } from '../../CommonData/InternalTaskStatus';

function TaskDetail() {
  
  const location = useLocation()
  const navigate = useNavigate()
  const [taskId,setTaskId] = useState()
   const [update_status_modal,setUpdate_status_modal] = useState(false)
  useEffect(()=>{
   if(location.state !== null)
   {
    const {task_id} = location.state
    if(task_id !== '')
    {
      setTaskId(task_id)
      getDetails(task_id)
    }
   }
   else
   {
    navigate('/internal-tasks')
   }
  },[location,update_status_modal])

  //Details
   const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const [data_detail,setData_detail] = useState({})
  const [loading,setLoading] = useState(false)
  const getDetails = async(id) =>
  {
    const res_data = await GetTaskDetails(id,auth_token,reg_id)
    //console.log('res_data:',res_data)
    if(res_data.success)
    {
      setData_detail(res_data.task)
      setLoading(true)
    }
    else
    {
      setData_detail({})
    }
  }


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

   //OnClick
   const [edit_modal,setEdit_modal] = useState(false)
   const [toast_show,setToast_show] = useState(false)
           const [api_del_msg,setApi_del_msg] = useState('')
            const [color,setColor] = useState('')

   const [addSubTask,setAddSubTask] = useState(false)
   const [editSubTask,setEditSubTask] = useState(false)

   //Edit
   const edit_fun = () =>
   {
    setEdit_modal(true)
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
        const getassigned_to = (id) =>
        {
           if(user.length !== 0)
           {
            const result = user.filter((val)=>val.id === id)
            if(result.length !== 0)
            {
                return `${result[0].first_name} ${result[0].last_name}`
            }
            else
            {
                return ''
            }
           }
        }

        //Get Prority
            const priority_arr = PMSPriority
            const getPriority = (value) =>
            {
                if(priority_arr.length !== 0)
                {
                    const result = priority_arr.filter((val)=>val.value === value)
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
        const status_arr = InternalTaskStatus
      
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
  
   //Update Status
      const [update_status,setUpdate_status] = useState('')
      const update_fun = (task_val) =>
      {
        if(task_val)
        {
        setUpdate_status(task_val)
        setUpdate_status_modal(true)
        }
      }
  return (
    <>
       {
        loading ?
        <>
        {
          Object.keys(data_detail || {}).length > 0 ?
          <>
    <div className={styles.task_detail_div}>
     <p className={styles.task_modal_title}>
     <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/> {data_detail.title ? data_detail.title : ''}
      </p>
      
      <div className='d-flex gap-3 align-items-center'>
         <button className={styles.top_bar_edit_btn}
                         onClick={()=>edit_fun()}>
                  Edit Task
                 </button>
      
      </div>
        
    </div>
    <div className={styles.task_content_div}>
      <Row className='m-0'>
          <Col lg={7} className={styles.task_detail_info_col}>
             <div className={styles.task_detail_info_main_div}>
               <p className={styles.task_detail_title}>
               {data_detail.title ? data_detail.title : '-'}
               </p>

               <p className={styles.task_detail_info}>
               {data_detail.description ? data_detail.description : '-'}
               </p>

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
                             onClick={()=>update_fun(data_detail.status)}>
                  {data_detail.status ? get_satus(data_detail.status) : '-'}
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
                  {data_detail.assigned_to ? getassigned_to(data_detail.assigned_to) : '-'}
                  </p>
                  </div>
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
                  {data_detail.due_date ? format(new Date(data_detail.due_date),'MMMM dd, yyyy') : '-'}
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
                  {data_detail.priority ? getPriority(data_detail.priority) : '-'}
                  </p>
                  </Col>
               </Row>


             </div>


               {/* Tabs */}
               {/* <Tabs
    defaultActiveKey="sub_task"
    className={styles.dash_tab}
  >
    <Tab eventKey="sub_task" title="Subtasks">
      <div className={styles.task_detail_tab_content_main_div}>
       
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

       
      <div className={styles.task_tab_subtask_div}
           ref={(el)=>open_ref.current[1]=el}>
         
          <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            1. Pagination
          </p>
          
         <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
            
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>
          
          
          <div className={styles.task_tab_subtask_check_div}
                >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            2. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
             
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>

         
          <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            3. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>

          
           <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            4. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
            
             <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
            
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>
          
           
           <div className={styles.task_tab_subtask_check_div}
                 >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            5. Accordian
          </p>
             
             <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
            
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

      
      <div className={styles.task_tab_subtask_div}
           ref={(el)=>open_ref.current[2]=el}>
         
          <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            1. Pagination
          </p>
          
         <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>
          
          
          <div className={styles.task_tab_subtask_check_div}
                >
           <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            2. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
            
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>

          
          <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            3. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
             
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>

           
           <div className={styles.task_tab_subtask_check_div}
                >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            4. Accordian
          </p>
             <div className={styles.task_detail_tab_subtask_hover_div}>
             
             <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
              <div className='action_view_edit_del_div'>
              <RiDeleteBinLine/>
              <div className='action_text_div'>
                Delete
              </div>
              </div>
             </div> 
          
          </div>
          
           
           <div className={styles.task_tab_subtask_check_div}
                 >
          <p className={`${styles.task_detail_tab_subtask_check} mb-0`}>
            5. Accordian
          </p>
             
             <div className={styles.task_detail_tab_subtask_hover_div}>
              
              <div className='action_view_edit_del_div'
                    onClick={()=>edit_sub_task_fun()}>
              <FaRegEdit/>
              <div className='action_text_div'>
                Edit
              </div>
              </div>
              
             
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
  </Tabs> */}
          </Col>

          <Col lg={5} className='p-0'>
          {/* Progress Bar */}
           <div className={styles.task_detail_progress_main_div}>
             <p className={styles.task_detail_progress_title}>
             Project Stats
             </p>

             <ProgressBarComp name='Progress' percentage='60'/>
           </div>
          {/* End of Progress Bar */}

          {/* Created Div */}
          <div className={styles.tast_detail_created_main_div}>
            <p>
            Created 19 December 2024 at 14:02
            </p>

            <p>
            Updated 19 December 2024 at 14:02
            </p>

          </div>
          {/* End of Created div */}
          </Col>
      </Row>
      
    </div>
    

  {/* Modal */}
  {
    edit_modal &&
  <EditTask 
  show={edit_modal}
  onHide={()=>setEdit_modal(false)}
  taskId={taskId}
  setApi_del_msg={setApi_del_msg}
  setToast_show={setToast_show}
  setColor={setColor}/>
}

{
        update_status_modal &&
     <UpdateStatus
      show={update_status_modal}
      onHide={()=>setUpdate_status_modal(false)}
      task_id={taskId}
      update_status={update_status}
      setApi_del_msg={setApi_del_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
        
    }

{
  addSubTask &&
  <AddSubTask
   show={addSubTask}
   onHide={()=>setAddSubTask(false)}
   />
}

{
  editSubTask &&
   <EditSubTask
   show={editSubTask}
   onHide={()=>setEditSubTask(false)}
   />
}

   {
           toast_show &&
           <MessageToast
          show={toast_show}
          setShow={setToast_show}
          api_msg={api_del_msg}
          color={color}/>
         }
   </>
   :
   <NoDataFound/>
 }
   </>
   :
   <Loader/>
  }
  </>
  )
}

export default TaskDetail
