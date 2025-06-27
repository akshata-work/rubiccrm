import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Col, Dropdown, FormSelect, Row, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { PMSPriority } from '../../CommonData/PMSPriority';
import { format } from 'date-fns';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import ArchieveTask from '../ProjectList/ArchieveTask';
import UpdateStatusTask from '../ProjectList/UpdateStatusTask';
import { PMSTaskStatus } from '../../CommonData/PMSTaskStatus';

//Icons
import { VscDebugStart } from "react-icons/vsc";
import { IoMdPause } from "react-icons/io";
import { RxResume } from "react-icons/rx";
import { TbPlayerStop } from "react-icons/tb";

function TaskList() {

    const [data,setData] = useState([])
    const [orignalPms,setOrignalPms] = useState([])  
    //Add project
    const [add_modal,setAdd_modal] = useState(false)
    const [loading,setLoading] = useState(false)
    const [archive_modal,setArchive_modal] = useState(false)
    const [status_modal,setStatus_modal] = useState(false)

    useEffect(()=>{
        getTaskData()
    },[add_modal,archive_modal,status_modal])

    const auth_token = useSelector((state)=>state.crm_authData.token)
     const getTaskData = async() =>
        {
          try
        {
          
          const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/tasklist`,{
              method: 'GET',
              headers: {
                'Content-Type' : 'application/json',
                'x-auth-token': auth_token
              }
             })
             const res_data = await response.json()
             //console.log('res_data_task_list:',res_data)
             if(res_data.status === '1')
             {
              const data = res_data.data.map((val)=>({
                ...val,
                //parentTaskName: val.parent_task ? val.parent_task.title ? val.parent_task.title  : '' : '',
                due_date_format: val.due_date ? format(new Date(val.due_date),'dd-MM-yyyy')  : '-' 
              }))
               
             setData(data)
             setOrignalPms(data)
             setLoading(true)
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
    const sorted = GetTableSortColumn(data,column,sortConfig, setSortConfig)
    setData(sorted);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
    {
      navigate('/pms-task-details',{
        state: {
          taskId: id
        }
       })
    }

  

//Search bar
       const [search_val,setSearch_val] = useState('')
   
       const onHandle_fun = (e) =>
       {
           setSearch_val(e.target.value)

           if(e.target.value !== '')
           {
            const filteredData = orignalPms.filter((val)=>
                val.title?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                //val.parentTaskName?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.description?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.priority?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.due_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.estimated_hours?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.project_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.project_manager_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.subtask_count?.toString().toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setData(filteredData)
           }
           else
           {
            setData(orignalPms)
           }
       }

//Toast
  const [toast_show,setToast_show] = useState(false)
  const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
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
    
    const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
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
        return result[0].name
      }
     }
  }

   //Task Status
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
            }
         }
         catch(error)
         {
           console.log('API error:',error)
         }
      
     }
return (
  <>
    {loading ? (
      <>
        {/* Top Bar */}
        <div className={styles.top_bar_main_div}>
          {/* Seacrh bar & List */}
          <div className={styles.topbar_search_list}>
            <InputGroup className={styles.top_search_bar}>
              <InputGroup.Text>
                <IoSearch
                  style={{ color: search_val !== "" ? "#4F4F4F" : "#2A2A3C80" }}
                />
              </InputGroup.Text>
              <Form.Control
                name="search_val"
                value={search_val}
                onChange={(e) => onHandle_fun(e)}
                onKeyDown={(e) => onkey_down(e)}
                style={{ color: search_val !== "" ? "#4F4F4F" : "#2A2A3C80" }}
                placeholder="Search Task"
              />
            </InputGroup>
          </div>

          {/* Filter,Add,Action */}
          {/* <div className={styles.topbar_filt_add_action_div}>
        <div className={styles.topbar_filt_add_div}>
        <div>
            <button className='tbl_filter_btn'>
                     <PiSlidersHorizontal/> Filter
            </button>
        </div>


        <div>
            <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>setAdd_modal(true)}>
             + Add
            </button>
        </div>
        </div>

     </div> */}
        </div>
        {/* End of Top Bar */}

        {/* List */}
        <div className={styles.list_main_div}>
          {data.length !== 0 ? (
            <Table className={styles.list_main_table} responsive>
              <thead>
                <tr>
                  <th></th>
                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Task{" "}
                      <div className="d-flex gap-0 flex-column">
                        {/* 'name' This name the name coming from the api should be same */}
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("title")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("title")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Description{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("description")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("description")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Priority{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("priority")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("priority")}
                        />
                      </div>
                    </div>
                  </th>
                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Due Date{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("due_date_format")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("due_date_format")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Est Hrs{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("estimated_hours")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("estimated_hours")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Project{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("project_name")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("project_name")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      PM{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("project_manager_name")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("project_manager_name")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Subtask Count{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("subtask_count")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("subtask_count")}
                        />
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className="d-flex gap-2 align-items-center">
                      Status{" "}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp
                          className={styles.list_angle}
                          onClick={() => handleSort("status")}
                        />
                        <FaAngleDown
                          className={styles.list_angle}
                          onClick={() => handleSort("status")}
                        />
                      </div>
                    </div>
                  </th>

                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.map((val, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div
                        className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`}
                        onClick={() => detail_fun(val.id)}
                      >
                        {val.title !== "undefined" && val.title !== null
                          ? val.title
                          : "-"}
                      </div>
                    </td>
                    <td>
                      {val.description !== "undefined" &&
                      val.description !== null
                        ? val.description
                        : "-"}
                    </td>
                    <td>
                      {val.priority !== "undefined" && val.priority !== null
                        ? getpriority(val.priority)
                        : "-"}
                    </td>
                    <td>
                      {val.due_date_format !== "undefined" &&
                      val.due_date_format !== null
                        ? val.due_date_format
                        : "-"}
                    </td>
                    <td>
                      {val.estimated_hours !== "undefined" &&
                      val.estimated_hours !== null
                        ? val.estimated_hours
                        : "-"}
                    </td>

                    <td>
                      {val.project_name !== "undefined" &&
                      val.project_name !== null
                        ? val.project_name
                        : "-"}
                    </td>

                    <td>
                      {val.project_manager_name !== "undefined" &&
                      val.project_manager_name !== null
                        ? val.project_manager_name
                        : "-"}
                    </td>

                    <td>
                      {val.subtask_count !== "undefined" &&
                      val.subtask_count !== null
                        ? val.subtask_count
                        : "-"}
                    </td>

                    <td>
                      <div className="d-flex gap-3">
                        <div
                          className={styles.list_status_div}
                          style={{ backgroundColor: "#EDF1F5" }}
                        >
                          {val.status !== "undefined" && val.status !== null
                            ? get_satus(val.status)
                            : "-"}
                        </div>

                        {val.status !== "completed" &&
                        val.status === "pending" ? (
                          <div
                            className="action_view_edit_del_div"
                            onClick={() => task_status_fun(val.id, "start")} //start is the name need to pass in the api url
                          >
                            <VscDebugStart />
                            <div className="action_text_div">Start</div>
                          </div>
                        ) : val.status === "in_progress" ? (
                          <div className="d-flex gap-2">
                            <div
                              className="action_view_edit_del_div"
                              onClick={() => task_status_fun(val.id, "pause")}
                            >
                              <IoMdPause />
                              <div className="action_text_div">Pause</div>
                            </div>

                            <div
                              className="action_view_edit_del_div"
                              onClick={() =>
                                task_status_fun(val.id, "complete")
                              }
                            >
                              <TbPlayerStop />
                              <div className="action_text_div">Complete</div>
                            </div>
                          </div>
                        ) : val.status === "on_hold" ? (
                          <div
                            className="action_view_edit_del_div"
                            onClick={() => task_status_fun(val.id, "resume")}
                          >
                            <RxResume />
                            <div className="action_text_div">Resume</div>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </td>

                    <td>
                      <Dropdown align="end">
                        <Dropdown.Toggle className={styles.list_drp}>
                          Action
                        </Dropdown.Toggle>

                        <Dropdown.Menu className={styles.list_drp_menu}>
                          <Dropdown.Item onClick={() => status_fun(val.id)}>
                            Update Status
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => archive_fun(val.id)}>
                            Archive
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <NoDataFound />
          )}
        </div>
        {/* End of List */}

        {archive_modal && (
          <ArchieveTask
            show={archive_modal}
            onHide={() => setArchive_modal(false)}
            delete_id={delete_id}
            setToast_show={setToast_show}
            setApi_del_msg={setApi_del_ter_msg}
            setColor={setColor}
          />
        )}

        {status_modal && (
          <UpdateStatusTask
            show={status_modal}
            onHide={() => setStatus_modal(false)}
            task_id={delete_id}
            setToast_show={setToast_show}
            setApi_del_msg={setApi_del_ter_msg}
            setColor={setColor}
          />
        )}

        {toast_show && (
          <MessageToast
            show={toast_show}
            setShow={setToast_show}
            api_msg={api_del_ter_msg}
            color={color}
          />
        )}
      </>
    ) : (
      <Loader />
    )}
  </>
);
}

export default TaskList
