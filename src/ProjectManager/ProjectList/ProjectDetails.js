import React, { lazy, useEffect, useState } from 'react'
//Css
import styles from '../../SuperAdmin/styles/PMS/ProjectDetails.module.css'
import { useLocation, useNavigate } from 'react-router-dom'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaRegCircleCheck } from "react-icons/fa6";
import { BiEditAlt } from "react-icons/bi";
import { LuCopyCheck } from "react-icons/lu";
import { IoCalendarClearOutline } from "react-icons/io5";

import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import { Col, Dropdown, Row, Table } from 'react-bootstrap';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import EditPMS from './EditPMS';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import AddTask from './AddTask';
import Loader from '../../CommonComponents/Loader';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import { format } from 'date-fns';
import { PMSPriority } from '../../CommonData/PMSPriority';
import { useSelector } from 'react-redux';
import { GetProjDetails } from './APIDetails/GetProjDetails';
import { TbCalendarDue, TbPlayerStop } from "react-icons/tb";
import { RiTaskLine } from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import ArchieveTask from './ArchieveTask';
import UpdateStatusTask from './UpdateStatusTask';
import { PMSTaskStatus } from '../../CommonData/PMSTaskStatus';

//Icons
import { VscDebugStart } from "react-icons/vsc";
import { IoMdPause } from "react-icons/io";
import { RxResume } from "react-icons/rx";
import EditTask from './EditTask';
import { PMSProjectStatus } from '../../CommonData/PMSProjectStatus';
import UpdateProjectStatus from './UpdateProjectStatus';

const CreateAutoTaskModal =lazy(()=>import('./CreateAutoTaskModal'));

function ProjectDetails() {
    const navigate = useNavigate()
    const location = useLocation()
    const [project_id,setProject_id] = useState()
    const [status_modal,setStatus_modal] = useState(false)
     const [addModal,setAddModal] = useState(false)
     const [auto_task,setAuto_task] = useState(false)
      const [update_proj_status,setUpdate_proj_status] = useState(false)
           const [edit_modal,setEdit_modal] = useState(false)
    useEffect(()=>{
      if(location.state !== null)
      {
        const {projId} = location.state;
        if(projId !== '')
        {
          setProject_id(projId)
          getDeatils(projId)
        }
      }
      else
      {
        navigate('/pms')
      }
    },[location,status_modal,addModal,auto_task,update_proj_status,edit_modal])
    
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const [detail_data,setDetail_data] = useState({})
    const [loading,setLoading] = useState(false)
    const getDeatils = async(id) =>
    {
      const res_data = await GetProjDetails(id,auth_token)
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
   
    //Task Table
    const [data,setData] = useState([])
    //Add Modal
    const [archive_modal,setArchive_modal] = useState(false)
     //Create auto task
      const [editModal,setEditModal] = useState(false)
    useEffect(()=>{
      getTaskData()
        
    },[addModal,project_id,archive_modal,auto_task,status_modal,editModal])

    const getTaskData = async() =>
    {
      try
    {
      
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/${project_id}/tasks/`,{
          method: 'GET',
          headers: {
            'Content-Type' : 'application/json',
            'x-auth-token': auth_token
          }
         })
         const res_data = await response.json()
         //console.log('res_data_task:',res_data)
         if(res_data.status === '1')
         {
          const data = res_data.data.map((val)=>({
            ...val,
            parentTaskName: val.parent_task ? val.parent_task.title ? val.parent_task.title  : '' : '',
            due_date_format: val.due_date ? format(new Date(val.due_date),'dd-MM-yyyy')  : '-' 
          }))
          setData(data)
         }
         else
         {
          setData([])
         }
      }
      catch(error)
      {
        console.log('API error:',error)
      }
    }
      //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
          
        const handleSort = (column) => {
        const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
            setData(sortedData);
        };

   

    // Detail page
    const detail_fun = (id) =>
      {
         navigate('/pms-task-details',{
          state: {
            taskId: id
          }
         })
      }

    //Add Task
    const [toast_show,setToast_show] = useState(false)
    const [toast_msg,setToast_msg] = useState('')
    const [color,setColor] = useState('')
    
     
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
     
       //archieve
          const [delete_id,setDelete_id] = useState()
          const archive_fun = (id) =>
          {
             setArchive_modal(true)
             setDelete_id(id)
          }
          
          
          const status_fun = (id) =>
          {
             setStatus_modal(true)
             setDelete_id(id)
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
        return
      }
     }
  }

  //Task Status
  const task_status_fun = async(id,name) =>
  {
      try
    {
      const res_body = {
        date: format(new Date(),'yyyy-MM-dd'),
        time: format(new Date(),'kk:mm')
      }
      //console.log('res_body_track:',res_body)
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/track_tasks/${id}/${name}`,{
          method: 'POST',
          headers: {
            'Content-Type' : 'application/json',
            'x-auth-token': auth_token
          },
          body: JSON.stringify(res_body)
         })
         const res_data = await response.json()
         //console.log('res_data_task:',res_data)
         if(res_data.status === '1')
         {
          getTaskData()
          if(name === 'complete')
          {
             getDeatils(project_id) //to update the card.call details only if status is complete else it throw error
          }
         }
      }
      catch(error)
      {
        console.log('API error:',error)
      }
   
  }

  //Edit Task
  const edit_fun = (id) =>
  {
    setDelete_id(id);
    setEditModal(true)
  }

   //Get Status
      const status_proj_arr = PMSProjectStatus
      const getStatus_fun = (id) =>
      {
        if(status_proj_arr.length !== 0)
        {
          const result = status_proj_arr.filter((val)=>val.value === id)
          if(result.length !== 0)
          {
            return result[0].name
          }
        }
      }
   //Team members
    const getTeamMembers = (team_arr) =>
    {
       if(team_arr.length !== 0)
       {
        const user_info = team_arr.map((val)=>({
          user_name: ((val.user) && (Object.keys(val.user).length > 0)) ?
                       val.user.first_name : ''
        }))
        //trim check for white space so if there is just space in the quotes
        const user_info_final = user_info.filter((val)=>val.user_name && val.user_name.trim() !== '')
                                         .map((val)=>val.user_name)
                                         .join(',')
        //console.log('user_info_final:',user_info_final)
        if(user_info_final)
        {
          return user_info_final
        }
        else
        {
          return '-'
        }
        
       }
    }
  return (
    <>
    {
      loading ?
      <>
     {
      Object.keys(detail_data || {}).length > 0 &&
      <>
      
       {/* Top Bar */}
       <div className={styles.top_bar_main_div}>
        {/* User Info */}
        <div className='d-flex gap-3 align-items-center'>
          <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

          <div className='d-flex gap-3 align-items-center'>
            
             <div className={styles.dummy_name_div}>
             {detail_data.project_name ? GetFirstLetters(detail_data.project_name) : '-'}
              
            </div>
            <div>
                <p className={styles.top_bar_lead_name}>
                <span> 
                {detail_data.project_name ? detail_data.project_name : ''}
                  </span> - <b>Due On:</b> {detail_data.due_date ? 
                                     format(new Date(detail_data.due_date),'do MM yyyy')
                                     : '-'}
                </p>

            </div>
          </div>
        </div>

        {/* Edit Action button */}
        <div className='d-flex gap-2'>
           {/*  Update Status */}
                     <button className={`${styles.top_bar_edit_btn} ${styles.top_bar_status_btn}`}
                              onClick={()=>setUpdate_proj_status(true)}>
                        Update Status
                      </button>
           {/* Edit */}
           <button className={styles.top_bar_edit_btn}
                    onClick={()=>setEdit_modal(true)}>
              Edit Project
            </button>
            {/* Create Auto Task */}
           <button className={styles.top_bar_task_btn} 
           onClick={()=>setAuto_task(true)}
           >
            Create Auto Task
           </button>

          
        </div>
      </div>
      {/* End of Top Bar */} 


      {/* Card */}
      <div className={styles.card_content_main_div}>
        {/* Card */}
        <div className={styles.card_main_div}>
         {/* Completed */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}
                 style={{backgroundColor: '#00800036',color: '#008000'}}>
              <FaRegCircleCheck/>
            </div>

            <div>
           <p className={styles.card_title}>
           {detail_data.stats ? 
                      detail_data.stats.completed_tasks !== 'undefined' &&  detail_data.stats.completed_tasks !== null ? 
                      detail_data.stats.completed_tasks : '-'
                      : '-'} completed
           </p> 
 
           {/* <p className={styles.card_subtitle}>
           in the last 7 days
           </p>  */}
           </div>
           </div>
 
         </div>
 
         {/* Overdue */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <TbCalendarDue/>
            </div>

            <div>
           <p className={styles.card_title}>
           {detail_data.stats ? 
                      detail_data.stats.overdue_tasks !== 'undefined' &&  detail_data.stats.overdue_tasks !== null ? 
                      detail_data.stats.overdue_tasks : '-'
                      : '-'} overdue
           </p> 
 
           {/* <p className={styles.card_subtitle}>
           in the last 7 days
           </p>  */}
           </div>
           </div>
 
         </div>
 
         {/* Total Subtask */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <LuCopyCheck/>
            </div>

            <div>
           <p className={styles.card_title}>
           {detail_data.stats ? 
                      detail_data.stats.total_subtasks !== 'undefined' &&  detail_data.stats.total_subtasks !== null ? 
                      detail_data.stats.total_subtasks : '-'
                      : '-'} subtask
           </p> 
 
           {/* <p className={styles.card_subtitle}>
           in the last 7 days
           </p>  */}
           </div>
           </div>
 
         </div>

         {/* Task */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <RiTaskLine/>
            </div>

            <div>
           <p className={styles.card_title}>
           {detail_data.stats ? 
                      detail_data.stats.total_tasks !== 'undefined' &&  detail_data.stats.total_tasks !== null ? 
                      detail_data.stats.total_tasks : '-'
                      : '-'} task
           </p> 
 
           {/* <p className={styles.card_subtitle}>
           in the next 7 days
           </p>  */}
           </div>
           </div>
 
         </div>

         {/* Team Members */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <FiUsers/>
            </div>

            <div>
           <p className={styles.card_title}>
           {detail_data.stats ? 
                      detail_data.stats.total_team_members !== 'undefined' &&  detail_data.stats.total_team_members !== null ? 
                      detail_data.stats.total_team_members : '-'
                      : '-'} team members
           </p> 
 
           {/* <p className={styles.card_subtitle}>
           in the next 7 days
           </p>  */}
           </div>
           </div>
 
         </div>
       </div>
       {/* End of Card */}
      </div>
      {/* End of Card */}

      {/* Information */}
              <div className={`${styles.detail_content_main_div} pt-4`}>
                  <p className={styles.detail_content_main_title}>
                  Project Information
                  </p>
                  <Row>
                    {/* First Col */}
                      <Col md={6}>
                  
      
                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Project Manager
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.project_manager ? 
                      detail_data.project_manager.first_name ? detail_data.project_manager.first_name : '-'
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                   <Row>
                                    <Col md={3} xs={6}>
                                     <p className={styles.detail_content_title}>
                                     Team Members
                                     </p>
                                     </Col>
                                      
                                     <Col md={9} xs={6}>
                                     <p className={styles.detail_content_info}>
                                     {
                                      ((detail_data.team) && (detail_data.team.length !== 0)) ? 
                                        getTeamMembers(detail_data.team) 
                                        : '-'
                                      }
                                     </p>
                                     </Col>
                                    </Row>

                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Priority
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.priority ? 
                      getpriority(detail_data.priority)
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Tag
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.tag ? 
                      detail_data.tag
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Status
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.status ? 
                      getStatus_fun(detail_data.status)
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Start Date
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.start_date ? 
                      format(new Date(detail_data.start_date),'dd-MM-yyyy')
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                  <Row>
                  <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Due Date
                   </p>
                   </Col>
                    
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.due_date ? 
                      format(new Date(detail_data.due_date),'dd-MM-yyyy')
                      : '-'}
                   </p>
                   </Col>
                  </Row>

                  <Row>
                      <Col md={3} xs={6}>
                   <p className={styles.detail_content_title}>
                   Description
                   </p>
                   </Col>
                   
                   <Col md={9} xs={6}>
                   <p className={styles.detail_content_info}>
                   {detail_data.project_description ? detail_data.project_description : '-'}
                   </p>
                   </Col>
                  </Row>
                      </Col>
                 
                 {/* Second Col */}
                  <Col md={6}></Col>
                  </Row>
                
              </div>

      {/* List */}
    <div className={styles.list_main_div}>
    <div className={styles.detail_title_add_btn_main_div}>
          <p className={`${styles.detail_content_main_title} mb-0`}>
           Task List
          </p>
  
          <button className={styles.detail_add_btn}
                  onClick={()=>setAddModal(true)}>
            + Add
          </button>
          </div>
      {
          data.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
              <tr>
                  <th></th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Task <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('title')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('title')}/>
                              </div>
                      </div>
                  </th>

                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                         Parent Task <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('parentTaskName')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('parentTaskName')}/>
                              </div>
                      </div>
                  </th>

                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Priority <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('priority')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('priority')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Due Date <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('due_date_format')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('due_date_format')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Estimated Hours <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('estimated_hours')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('estimated_hours')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Status <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')}/>
                              </div>
                      </div>
                  </th>
                
                <th></th>
              </tr>
          </thead>
          <tbody>
              {data.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                             onClick={() => detail_fun(val.id)}>
                         
                         {val.title !== 'undefined' && val.title !== null ? val.title : '-'}
                          
                        </div>
                          
                      </td>
                      <td>
                       {val.parentTaskName ? val.parentTaskName : '-'}
                          
                      </td>

                      <td>
                      {val.priority !== 'undefined' && val.priority !== null ? getpriority(val.priority) : '-'}
                      </td>

                      <td>
                      {val.due_date_format !== 'undefined' && val.due_date_format !== null ? val.due_date_format : '-'}
                      </td>

                      <td>
                      {val.estimated_hours !== 'undefined' && val.estimated_hours !== null ? val.estimated_hours : '-'}
                      </td>

                      <td>
                        <div className='d-flex gap-3'>

                        <div className={styles.list_status_div}>
                        {val.status !== 'undefined' && val.status !== null ? get_satus(val.status) : '-'}
                        </div>
                        
                        {
                          val.status !== 'completed' &&
                          val.status === 'pending' ?
                           <div className='action_view_edit_del_div'
                              onClick={()=>task_status_fun(val.id,'start')}//start is the name need to pass in the api url
                              >
                          <VscDebugStart/>
                        <div className='action_text_div'>
                            Start
                        </div>
                        </div>
                        :
                        val.status === 'in_progress' ?
                         <div className='d-flex gap-2'>
                          <div className='action_view_edit_del_div'
                              onClick={()=>task_status_fun(val.id,'pause')}>
                          <IoMdPause/>
                        <div className='action_text_div'>
                            Pause
                        </div>
                        </div>

                        <div className='action_view_edit_del_div'
                              onClick={()=>task_status_fun(val.id,'complete')}>
                          <TbPlayerStop/>
                        <div className='action_text_div'>
                            Complete
                        </div>
                        </div>
                         </div>
                        :
                        val.status === 'on_hold' ?
                        <div className='action_view_edit_del_div'
                              onClick={()=>task_status_fun(val.id,'resume')}>
                          <RxResume/>
                        <div className='action_text_div'>
                            Resume
                        </div>
                        </div>
                        :
                        ''
                         
                        }
                        
                        </div>
                      </td>

                      <td>
                        <Dropdown align="end">
                    <Dropdown.Toggle className={styles.list_drp}>
                    Action
                    </Dropdown.Toggle>
              
                    <Dropdown.Menu className={styles.list_drp_menu}>
                      <Dropdown.Item onClick={()=>edit_fun(val.id)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={()=>status_fun(val.id)}>Update Status</Dropdown.Item>
                      <Dropdown.Item onClick={()=>archive_fun(val.id)}>Archive</Dropdown.Item>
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
    {/* End of List */}

    {/* Modal */}
    {
        auto_task &&
        <CreateAutoTaskModal
        show={auto_task}
        onHide={()=>setAuto_task(false)}
        project_id={project_id}
        setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
    }
    
    {
        edit_modal &&
        <EditPMS
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        project_id={project_id}
        setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
    }

    {
                update_proj_status &&
                <UpdateProjectStatus
                show={update_proj_status}
                onHide={()=>setUpdate_proj_status(false)}
                proj_id={project_id}
                setToast_show={setToast_show}
                setApi_del_msg={setToast_msg}
                setColor={setColor}/>
              }

     {
        addModal &&
        <AddTask
        show={addModal}
        onHide={()=>setAddModal(false)}
        project_id={project_id}
        setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
    }

     {
          archive_modal &&
          <ArchieveTask
          show={archive_modal}
          onHide={()=>setArchive_modal(false)}
          delete_id={delete_id}
          setToast_show={setToast_show}
          setApi_del_msg={setToast_msg}
          setColor={setColor}/>
        }

      {
          status_modal &&
          <UpdateStatusTask
          show={status_modal}
          onHide={()=>setStatus_modal(false)}
          task_id={delete_id}
          setToast_show={setToast_show}
          setApi_del_msg={setToast_msg}
          setColor={setColor}/>
        }

        {
      editModal &&
       <EditTask
     show={editModal}
     onHide={()=>setEditModal(false)}
     task_id={delete_id}
     setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
    }

    {
      toast_show &&
      <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={toast_msg}
    color={color} />
    } 
    </>
   }
   {/* {console.log('auto_task:',auto_task)} */}
    </>
    :
    <Loader/>
  }


    </>
  )
}

export default ProjectDetails
