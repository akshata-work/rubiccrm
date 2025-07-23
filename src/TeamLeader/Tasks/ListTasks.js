import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Tasks/ListTask.module.css'
import { Col, Dropdown, Form, Row, Table } from 'react-bootstrap'


//Icons
import { FaAngleDown, FaAngleUp, FaCalendarAlt } from "react-icons/fa";
import { GrAttachment } from "react-icons/gr";
import AttachmentModal from './AttachmentModal';
import CreateTask from './CreateTask';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PMSPriority } from '../../CommonData/PMSPriority';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import Loader from '../../CommonComponents/Loader';
import DeleteModal from './DeleteModal';
import UpdateStatus from './UpdateStatus';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { InternalTaskStatus } from '../../CommonData/InternalTaskStatus';

function ListTasks() {
   

    const [task,setTask] = useState([])
    const [addTask,setAddTask] = useState(false)
     const [delete_modal,setDelete_modal] = useState(false)
     const [update_status_modal,setUpdate_status_modal] = useState(false)
    const [user,setUser] = useState([])
    
        useEffect(()=>{
            getTask()
        },[addTask,delete_modal,update_status_modal,user])
        
         const auth_token = useSelector((state)=>state.crm_authData.token)
        const role_id = useSelector((state)=>state.crm_authData.role_id)
        const [loading,setLoading] = useState(false)
        const getTask = async() =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}internal_tasks/list/${role_id}`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              console.log('res_data_task_list:',res_data)
              if(res_data.success)
              {
                const data = res_data.tasks.map((val)=>({
                  ...val,
                  assigned_by_format: val.assigned_by ? getassigned_by_to(val.assigned_by) : '-',
                  assigned_to_format: val.assigned_to ? getassigned_by_to(val.assigned_to) : '-',
                  status_format: val.status ? get_status(val.status) : '-'
                }))
                setTask(data)
                setLoading(true)
              }
              else
              {
                setTask([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }
        }
       



    //Add Task
        const [toast_show,setToast_show] = useState(false)
        const [api_del_msg,setApi_del_msg] = useState('')
         const [color,setColor] = useState('')
    
    //Detail page
    const navigate = useNavigate()
    const detail_task_fun = (id) =>
    {
        navigate('/internal-task-details',{
            state: {
                task_id: id
            }
        })
    }

    //Get User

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
    const getassigned_by_to = (id) =>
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

    //Attachment
    const [attachment_task,setAttachment_task] = useState(false)
    const [attachment_name,setAttachment_name] = useState('')
    const open_attachment = (name) =>
    {
        setAttachment_task(true)
        setAttachment_name(name)
    }

     //Delete
     const [task_id,setTask_id] = useState()
     const delete_fun = (id) =>
    {
        setTask_id(id)
        setDelete_modal(true)
    }

    //Update Status
    const [update_status,setUpdate_status] = useState('')
    const update_fun = (id,task_val) =>
    {
      setUpdate_status(task_val)
      setUpdate_status_modal(true)
        setTask_id(id)
    }

    //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
                
        const handleSort = (column) => {
        const sortedData = GetTableSortColumn(task,column,sortConfig, setSortConfig)
                  setTask(sortedData);
              };

    //Status
    const status_arr = InternalTaskStatus

    const get_status = (id) =>
    {
      if(status_arr.length !== 0)
      {
        const result = status_arr.find((val)=>val.value === id)
        if(result)
        {
          return result.name
        }
      }
    }
  return (
    <>
    {
      loading ?
      <>
    {/* Top Bar */}
      <div className={styles.task_top_bar_main_div}>
         {/* <div>
            <p className={styles.task_name}>
            Welcome, Amanda
            </p>

            <p className={styles.task_date}>
            Tue, 07 June 2022
            </p>
         </div> */}
         <p className={styles.task_tbl_name}>
        All Tasks
        </p>

         <button className={`${styles.task_add_btn} tbl_add_btn`} onClick={()=>setAddTask(true)}>
            + Add
         </button>
      </div>
    {/* End of Top Bar */}

    {/* Task Details */}
    {/* <Row className='m-0'>
        <Col lg={12}> */}
        {/* <p className={styles.task_tbl_name}>
        All Task
        </p> */}

        <div className={styles.task_tbl_div}>
        {
            task.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                   <th></th>
                    <th>
                      <div className='d-flex gap-2 align-items-center'>
                                Task Title <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('title')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('title')}/>
                                    </div>
                            </div>
                      
                    </th>
                    <th>
                      <div className='d-flex gap-2 align-items-center'>
                                Assigned By <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('assigned_by_format')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('assigned_by_format')}/>
                       </div>
                      </div>
                    </th>

                     <th>
                      <div className='d-flex gap-2 align-items-center'>
                                Assigned To <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('assigned_to_format')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('assigned_to_format')}/>
                       </div>
                      </div>
                    </th>
                    <th>
                       <div className='d-flex gap-2 align-items-center'>
                                Due Date  <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                       </div>
                      </div>
                    </th>

                    <th>
                      <div className='d-flex gap-2 align-items-center'>
                                Attachment  <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('upload_files')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('upload_files')}/>
                       </div>
                      </div>
                          
                    </th>

                    <th>
                       <div className='d-flex gap-2 align-items-center'>
                                Priority  <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('priority')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('priority')}/>
                       </div>
                      </div>
                      
                    </th>

                     <th>
                       <div className='d-flex gap-2 align-items-center'>
                                Status  <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_format')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_format')}/>
                       </div>
                      </div>
                      
                    </th>

                    <th></th>
                </tr>
            </thead>
            <tbody>
                {task.map((val,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                        <td className={styles.list_task_cursor_td} onClick={()=>detail_task_fun(val.id)}>
                        {val.title !== 'undefined' && val.title !== null ? val.title : '-'}   
                        </td>

                        <td>
                        {val.assigned_by_format}
                        </td>

                        <td>
                        {val.assigned_to_format}
                        </td>

                        <td>
                        {val.due_date !== 'undefined' && val.due_date !== null ? 
                          <div className={styles.task_tbl_date_attahment_main_div}>
                            <FaCalendarAlt/>  {val.due_date}
                          </div>
                         : 
                         '-'}
                            
                        </td>

                        <td>
                        {val.upload_files !== 'undefined' && val.upload_files !== null ? 
                          <div className={styles.task_tbl_date_attahment_main_div} 
                               style={{cursor: 'pointer'}} 
                               onClick={()=>open_attachment(val.upload_files)}
                               >
                            <GrAttachment/>  View Attachment
                          </div>
                         : 
                         '-'}
                            
                        </td>
                        <td>
                        {
                        val.priority !== 'undefined' && val.priority !== null ? 
                        <div
                        className={styles.task_prority_div}
                        style={{ backgroundColor: '#1e94bd36', color: "#1E94BD" }}
                    >
                        {getPriority(val.priority)}
                    </div> 
                    : '-'}
                            
                        </td>

                         <td>
                        {val.status_format}
                        </td>

                        <td>
                              <Dropdown align="end" className='d-flex justify-content-center'>
                              <Dropdown.Toggle className={styles.list_drp}>
                              Action
                              </Dropdown.Toggle>
                        
                              <Dropdown.Menu className={styles.list_drp_menu}>
                               <Dropdown.Item onClick={()=>update_fun(val.id,val.status)}>Update Status</Dropdown.Item>
                                <Dropdown.Item onClick={()=>delete_fun(val.id)}>Delete</Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                            </td>

                    </tr>
                ))}
            </tbody>
    </Table>
    :
    <NoDataFound/>
        }
        </div>
        {/* </Col> */}

        {/* <Col lg={4}>
        <p className={styles.task_tbl_name}>
        Latest Activity
        </p>

       
        <div className={styles.task_latest_act_main_div}>
            <div className={styles.task_latest_act_div}>
                <div className={styles.task_latest_act_name}>
                UI/UX Designer  
                </div>

                <p className={styles.task_latest_act_title}>
                Create E-Learning  Landing Page
                </p>

                <p className={styles.task_latest_desc}>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an.
                </p>

                <div className='d-flex gap-3 align-items-center'>
                    <div className={styles.task_latest_img_div}></div>
                    <p className={styles.task_latest_act_img_name}>
                    Reza Hory
                    </p>
                </div>
            </div>

           
            <div className={styles.task_latest_divider}></div>

            
            <div className={styles.task_latest_date_div}>
            <div className='d-flex gap-3 align-items-center'>
                <FaCalendarAlt className={styles.task_latest_cal_icon}/>
                <p className={styles.task_latest_date}>
                Due to: <span>25 July 2022</span>
                </p>
            </div>
            </div>
        </div>

        

        </Col> */}
    {/* </Row> */}

    {/* Modal */}
    {
        attachment_task &&
    <AttachmentModal
     show={attachment_task}
     onHide={()=>setAttachment_task(false)}
     attachment_name={attachment_name}/>
    }
    
    {
        addTask &&
     <CreateTask
      show={addTask}
      onHide={()=>setAddTask(false)}
      setApi_del_msg={setApi_del_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
        
    }

    {
        update_status_modal &&
     <UpdateStatus
      show={update_status_modal}
      onHide={()=>setUpdate_status_modal(false)}
      task_id={task_id}
      update_status={update_status}
      setApi_del_msg={setApi_del_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
        
    }
     
     {
        delete_modal &&
        <DeleteModal 
        show={delete_modal}
        onHide={()=>setDelete_modal(false)}
        delete_id={task_id}
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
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
      <Loader/>
    }
    </>
  )
}

export default ListTasks
