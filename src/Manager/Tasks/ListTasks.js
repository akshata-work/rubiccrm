import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Tasks/ListTask.module.css'
import { Col, Form, Row, Table } from 'react-bootstrap'


//Icons
import { FaCalendarAlt } from "react-icons/fa";
import { GrAttachment } from "react-icons/gr";
import AttachmentModal from './AttachmentModal';
import CreateTask from './CreateTask';
import { useNavigate } from 'react-router-dom';

function ListTasks() {
    const dummy_task = [
        { id: 1, title: 'UI/UX Designer', assigned_by: "-", date: '23 March 2025',attachment: '1', prority: 'Important'},
        { id: 2, title: 'UI/UX Designer', assigned_by: "-", date: '23 March 2025',attachment: '2', prority: 'Important'},
    ];

    const [task,setTask] = useState([])
    
        useEffect(()=>{
            setTask(dummy_task)
        },[])
       

    //Attachment Task
    const [attachment_task,setAttachment_task] = useState(false)


    //Add Task
    const [addTask,setAddTask] = useState(false)
    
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
  return (
    <>
    {/* Top Bar */}
      <div className={styles.task_top_bar_main_div}>
         <div>
            <p className={styles.task_name}>
            Welcome, Amanda
            </p>

            <p className={styles.task_date}>
            Tue, 07 June 2022
            </p>
         </div>

         <button className={`${styles.task_add_btn} tbl_add_btn`} onClick={()=>setAddTask(true)}>
            + Add
         </button>
      </div>
    {/* End of Top Bar */}

    {/* Task Details */}
    <Row className='m-0'>
        <Col lg={8}>
        <p className={styles.task_tbl_name}>
        All Task
        </p>

        <div className={styles.task_tbl_div}>
        {
            task.length !== 0 &&
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                   <th></th>
                    <th>
                            Task Title
                    </th>
                    <th>
                            Assigned By 
                      
                    </th>
                    <th>
                            Date 
                     
                    </th>

                    <th>
                         Attachment 
                    </th>

                    <th>
                      Priority
                    </th>
                </tr>
            </thead>
            <tbody>
                {task.map((val,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                        <td className={styles.list_task_cursor_td} onClick={()=>detail_task_fun(val.id)}>
                        {val.title !== 'undefined' && val.title !== null ? val.title : ''}   
                        </td>

                        <td>
                        {val.assigned_by !== 'undefined' && val.assigned_by !== null ? val.assigned_by : ''}
                            
                        </td>

                        <td>
                        {val.date !== 'undefined' && val.date !== null ? 
                          <div className={styles.task_tbl_date_attahment_main_div}>
                            <FaCalendarAlt/>  {val.date}
                          </div>
                         : 
                         ''}
                            
                        </td>

                        <td>
                        {val.attachment !== 'undefined' && val.attachment !== null ? 
                          <div className={styles.task_tbl_date_attahment_main_div} 
                               style={{cursor: 'pointer'}} onClick={()=>setAttachment_task(true)}>
                            <GrAttachment/>  {val.attachment}
                          </div>
                         : 
                         ''}
                            
                        </td>
                        <td>
                        {
                        val.prority !== 'undefined' && val.prority !== null ? 
                        <div
                        className={styles.task_prority_div}
                        style={{ backgroundColor: '#1e94bd36', color: "#1E94BD" }}
                    >
                        {val.prority}
                    </div> 
                    : ''}
                            
                        </td>

                    </tr>
                ))}
            </tbody>
    </Table>
        }
        </div>
        </Col>

        <Col lg={4}>
        <p className={styles.task_tbl_name}>
        Latest Activity
        </p>

        {/* Div 1 */}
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

            {/* Divider */}
            <div className={styles.task_latest_divider}></div>

            {/* Date */}
            <div className={styles.task_latest_date_div}>
            <div className='d-flex gap-3 align-items-center'>
                <FaCalendarAlt className={styles.task_latest_cal_icon}/>
                <p className={styles.task_latest_date}>
                Due to: <span>25 July 2022</span>
                </p>
            </div>
            </div>
        </div>

        {/* Div 2 */}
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

            {/* Divider */}
            <div className={styles.task_latest_divider}></div>

            {/* Date */}
            <div className={styles.task_latest_date_div}>
            <div className='d-flex gap-3 align-items-center'>
                <FaCalendarAlt className={styles.task_latest_cal_icon}/>
                <p className={styles.task_latest_date}>
                Due to: <span>25 July 2022</span>
                </p>
            </div>
            </div>
        </div>

        </Col>
    </Row>

    {/* Modal */}
    <AttachmentModal
     show={attachment_task}
     onHide={()=>setAttachment_task(false)}
     />

     <CreateTask
      show={addTask}
      onHide={()=>setAddTask(false)}
      />
    </>
  )
}

export default ListTasks
