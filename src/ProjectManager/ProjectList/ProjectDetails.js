import React, { lazy, useEffect, useState } from 'react'
//Css
import styles from '../../SuperAdmin/styles/PMS/ProjectDetails.module.css'
import { useNavigate } from 'react-router-dom'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaRegCircleCheck } from "react-icons/fa6";
import { BiEditAlt } from "react-icons/bi";
import { LuCopyCheck } from "react-icons/lu";
import { IoCalendarClearOutline } from "react-icons/io5";

import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import { Table } from 'react-bootstrap';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import EditPMS from './EditPMS';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import AddTask from './AddTask';

const CreateAutoTaskModal =lazy(()=>import('./CreateAutoTaskModal'));

function ProjectDetails() {
    const navigate = useNavigate()
    const dummy_data = [
        {
            id: 1,
            task: 'PSD to HTML Conversion for the screens',
            reporter: 'Rashmi',
            status: 'In Progress',
            priority: 'High',
            subtask: '0/3',
            due_date: '20/04/2025'
        },
        {
            id: 2,
            task: 'PSD to HTML',
            reporter: 'Rashmi',
            status: 'In Progress',
            priority: 'High',
            subtask: '0/3',
            due_date: '20/04/2025'
        },
    ]
   
    const [data,setData] = useState([])
    //Add Modal
    const [addModal,setAddModal] = useState(false)
    useEffect(()=>{
        setData(dummy_data)
    },[addModal])
      //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
          
        const handleSort = (column) => {
        const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
            setData(sortedData);
        };

    //Create auto task
    const [auto_task,setAuto_task] = useState(false)

    // Detail page
    const detail_fun = (id) =>
      {
         navigate('/pms-task-details')
      }

      //Edit
      const [edit_modal,setEdit_modal] = useState(false)
      const [edit_id,setEdit_id] = useState()
      const edit_fun = (id) =>
      {
        setEdit_id(id)
        setEdit_modal(true)
      }

    //Add Task
    const [task_id,setTask_id] = useState()
    const [toast_show,setToast_show] = useState(false)
    const [toast_msg,setToast_msg] = useState('')
    const add_task = (id) =>
      {
        setTask_id(id)
        setAddModal(true)
      } 
  return (
    <>
       {/* Top Bar */}
       <div className={styles.top_bar_main_div}>
        {/* User Info */}
        <div className='d-flex gap-3 align-items-center'>
          <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

          <div className='d-flex gap-3 align-items-center'>
            
             <div className={styles.dummy_name_div}>
             {GetFirstLetters('Project Name')}
              
            </div>
            <div>
                <p className={styles.top_bar_lead_name}>
                <span> 
                Project Name
                  </span> - Project Name
                </p>

            </div>
          </div>
        </div>

        {/* Edit Action button */}
        <div className='d-flex gap-2'>
           {/* Edit */}
           <button className={styles.top_bar_edit_btn}
                    onClick={()=>edit_fun(1)}>
              Edit
            </button>
            {/* Create Auto Task */}
           <button className={styles.top_bar_task_btn} 
           //onClick={()=>setAuto_task(true)}
           >
            Create Auto Task
           </button>

          
        </div>
      </div>
      {/* End of Top Bar */} 

      {/* Content */}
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
           10 completed
           </p> 
 
           <p className={styles.card_subtitle}>
           in the last 7 days
           </p> 
           </div>
           </div>
 
         </div>
 
         {/* Updated */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <BiEditAlt/>
            </div>

            <div>
           <p className={styles.card_title}>
           37 updated
           </p> 
 
           <p className={styles.card_subtitle}>
           in the last 7 days
           </p> 
           </div>
           </div>
 
         </div>
 
         {/* Created */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <LuCopyCheck/>
            </div>

            <div>
           <p className={styles.card_title}>
           37 created
           </p> 
 
           <p className={styles.card_subtitle}>
           in the last 7 days
           </p> 
           </div>
           </div>
 
         </div>

         {/* Due */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
            <div className={styles.card_icon_div}>
              <IoCalendarClearOutline/>
            </div>

            <div>
           <p className={styles.card_title}>
           0 due soon
           </p> 
 
           <p className={styles.card_subtitle}>
           in the next 7 days
           </p> 
           </div>
           </div>
 
         </div>
       </div>
       {/* End of Card */}
      </div>
      {/* End of Content */}

      {/* List */}
    <div className={styles.list_main_div}>
    <div className={styles.detail_title_add_btn_main_div}>
          <p className={`${styles.detail_content_main_title} mb-0`}>
           Task List
          </p>
  
          <button className={styles.detail_add_btn}
                  onClick={()=>add_task(1)}>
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
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('task')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('task')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Reporter <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('reporter')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('reporter')}/>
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
                          Subtask <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('subtask')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('subtask')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Due Date <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                              </div>
                      </div>
                  </th>

              </tr>
          </thead>
          <tbody>
              {data.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => detail_fun(val.id)}>
                         
                         {val.task !== 'undefined' && val.task !== null ? val.task : ''}
                          
                        </div>
                          
                      </td>
                      <td>
                      {val.reporter !== 'undefined' && val.reporter !== null ? val.reporter : ''}
                          
                      </td>
                      <td>
                        <div className={styles.list_status_div}>
                        {val.status !== 'undefined' && val.status !== null ? val.status : ''}
                        </div>
                      </td>
                      <td>
                      {val.priority !== 'undefined' && val.priority !== null ? val.priority : ''}
                      </td>
                      <td>
                      {val.subtask !== 'undefined' && val.subtask !== null ? val.subtask : ''}
                      </td>
                      <td>
                      {val.due_date !== 'undefined' && val.due_date !== null ? val.due_date : ''}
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
        />
    }
    
    {
        edit_modal &&
        <EditPMS
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        />
    }

     {
        addModal &&
        <AddTask
        show={addModal}
        onHide={()=>setAddModal(false)}
        setToast_show={setToast_show}
        setToast_msg={setToast_msg}/>
    }

    {
      toast_show &&
      <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={toast_msg}
    />
    }


    {/* {console.log('auto_task:',auto_task)} */}
    </>
  )
}

export default ProjectDetails
