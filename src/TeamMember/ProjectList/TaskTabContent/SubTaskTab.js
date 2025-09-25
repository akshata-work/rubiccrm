import React, { useEffect, useRef,useState } from 'react'
//Css
import styles from '../../../SuperAdmin/styles/PMS/TaskDetails.module.css'
import { Form} from 'react-bootstrap'

//Icons
import { IoTriangleSharp } from "react-icons/io5";
import AddSubTask from '../AddSubTask'
import EditSubTask from '../EditSubTask'
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { useSelector } from 'react-redux';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';

function SubTaskTab({setToast_show,setToast_msg,setColor,task_id}) {
  //Tabs
   const [addSubTask,setAddSubTask] = useState(false)
     const [editSubTask,setEditSubTask] = useState(false)
  
           
              //Edit Sub Task
              const edit_sub_task_fun = () =>
               {
                setEditSubTask(true)
               }
  
      // Sub Task
      const [subtask,setSubtask] = useState([])
      const auth_token = useSelector((state)=>state.crm_authData.token)
      useEffect(()=>{
                getfile()
              },[task_id,addSubTask])
      
              const getfile = async() =>
              {
                try
                {
                  const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/tasks/${task_id}/subtasks/`,{
                      method: 'GET',
                      headers: {
                        'Content-Type' : 'application/json',
                        'x-auth-token': auth_token
                      }
                     })
                     const res_data = await response.json()
                     console.log('res_data_attach:',res_data)
                     if(res_data.status === '1')
                     {
                      setSubtask(res_data.data)
                     }
                     else
                     {
                      setSubtask([])
                     }
                    return res_data
                  }
                  catch(error)
                  {
                    console.log('API error:',error)
                  }
              }
    return (
      <>
        {/* <div className={styles.task_detail_tab_content_main_div}> */}
       
            <div>
              <div className={styles.sub_tasktitle_add_btn}>
              <p className={styles.comment_attach_subTask_list_title}>
        Subtask List
      </p>
              <button className={styles.task_detail_tab_content_add_btn}
                    onClick={()=>setAddSubTask(true)}>
              + Add
            </button>
  
              </div>
      
      {
        subtask.length !== 0 ?
        <>
        {
          subtask.map((val,index)=>{
            return <div className='mt-4' key={index}>
        
        <Form.Check
                    type='checkbox'
                    label={val.title ? val.title : '-'}
                    className={styles.task_detail_tab_subtask_check}
              />
            </div>
          })
        }
        
        </>
        :
        <NoDataFound/>
      }
      </div>
            
           
          {/* </div> */}
  
          {
      addSubTask &&
        <AddSubTask
        show={addSubTask}
        onHide={()=>setAddSubTask(false)}
        task_id={task_id}
        setToast_show={setToast_show}
        setToast_msg={setToast_msg}
        setColor={setColor}/>
      }
  
  
      {
        editSubTask &&
         <EditSubTask
       show={editSubTask}
       onHide={()=>setEditSubTask(false)}
       />
      }
      </>
    )
  }

export default SubTaskTab
