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
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';
import AssignTeamModal from './AssignTeamModal';
import { format } from 'date-fns';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import UploadAttachmentModal from './UploadAttachmentModal';
import UpdateProjectStatus from './UpdateProjectStatus';
import { PMSProjectStatus } from '../../CommonData/PMSProjectStatus';
import EditPMS from './EditPMS';
import GetProjectListAPI from '../../CommonFunctions/GetProjectListAPI';
import { GetUserList } from '../../CommonFunctions/GetUserList';

//Note 
//Created By is showed in the list.Created By is not showed in TM,TL user role

function ListPMS() {
    
        const [pms,setPms] = useState([])
        const [orignalPms,setOrignalPms] = useState([]) 
        const [loading,setLoading] = useState(false) 
        const [update_status,setUpdate_status] = useState(false)
        const [edit_modal,setEdit_modal] = useState(false)
        //Add project
        // const [add_modal,setAdd_modal] = useState(false)
        const [user,setUser] = useState([])
    
        useEffect(()=>{

            getProjectData()
            
        },[update_status,edit_modal,user])
        
        //User
        useEffect(()=>{
                        getUserData()
                      },[])
                      const getUserData = async() =>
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
        const auth_token = useSelector((state)=>state.crm_authData.token)
        const getProjectData = async() =>
        {
            try
            {
               const res_data = await GetProjectListAPI(auth_token)
                //console.log('data:',res_data)
                if(res_data.status === '1')
                {
                    const data = res_data.data.map((val)=>({
                        ...val,
                        status_format : val.status ? getStatus_fun(val.status) : '-',
                        reporter_name: val.project_manager ? val.project_manager.first_name ? val.project_manager.first_name : '-' : '-',
                        duration: (val.start_date  && val.due_date) ? 
                                  `${format(new Date(val.start_date),'dd-MM-yyyy')} to ${format(new Date(val.due_date),'dd-MM-yyyy')}` 
                                  : '-',
                        created_by_name: val.created_by ? getCreatedBy(val.created_by) : '-',
                    }))
                    //console.log('data:',data)
                    setPms(data)
                    setOrignalPms(data)
                    setLoading(true)
                }
                else
                {
                    setPms([])
                    setOrignalPms([])
                }
            }
            catch(error)
            {
                console.error('Api error:',error)
            }
        }
       
        //Get Created By
      const getCreatedBy = (id) =>
      {
        if(user.length !== 0)
        {
          const result = user.find((val)=>val.id === id)
          if(result)
          {
            return `${result.first_name} ${result.last_name}`
          }
        }
      }
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sorted = GetTableSortColumn(pms,column,sortConfig, setSortConfig)
        setPms(sorted);
        };
    
        const navigate = useNavigate()
    
        // Detail page
        const lead_detail_fun = (id) =>
        {
           navigate('/project-details',{
            state: {
                projId: id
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
                    val.project_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.status_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.totalTasks?.toString().toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.reporter_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.duration?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.created_by_name?.toLowerCase().includes(e.target.value.toLowerCase())
                )
                setPms(filteredData)
               }
               else
               {
                setPms(orignalPms)
               }
           }

    //Toast
      const [toast_show,setToast_show] = useState(false)
      const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
      const [color,setColor] = useState('')

      //Assign Team
      const [assign_modal,setAssign_modal] = useState(false)
      const [proj_id,setProj_id] = useState()
      const assign_fun = (id) =>
      {
        setProj_id(id);
        setAssign_modal(true)
      }

      //Upload Attachment
      const [upload_attachment,setUpload_attachment] = useState(false)
      const upload_attach = (id) =>
      {
        setProj_id(id);
        setUpload_attachment(true)
      }

      const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

  //Update Status
  const update_status_fun = (id) =>
  {
     setProj_id(id);
     setUpdate_status(true)
  }

  //Get Status
  const status_arr = PMSProjectStatus
  const getStatus_fun = (id) =>
  {
    if(status_arr.length !== 0)
    {
      const result = status_arr.filter((val)=>val.value === id)
      if(result.length !== 0)
      {
        return result[0].name
      }
    }
  }

  //Edit
  const edit_fun = (id) =>
  {
    setEdit_modal(true);
    setProj_id(id)
  }
  return (
    <>
    {
        loading ?
        <>
       {/* Top Bar */}
       <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={styles.topbar_search_list}>
         <InputGroup className={styles.top_search_bar}>
        <InputGroup.Text>
        <IoSearch style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
           name='search_val'
           value={search_val}
           onChange={(e)=>onHandle_fun(e)}
           onKeyDown={(e)=>onkey_down(e)}
           style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Project"
          />
      </InputGroup>


         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            
            {/* Add New Project */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/add-pms')}>
                 + Add
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            pms.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Project Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('project_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('project_name')}/>
                                </div>
                        </div>
                    </th>
                    
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_format')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Task <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('totalTasks')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('totalTasks')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Reporter <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('reporter_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('reporter_name')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Duration <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('duration')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('duration')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Created By <div className='d-flex gap-0 flex-column'>
                      <FaAngleUp className={styles.list_angle} onClick={() => handleSort('created_by_name')}/>
                      <FaAngleDown className={styles.list_angle} onClick={() => handleSort('created_by_name')}/>
                    </div>
                    </div>
                    </th>

                    <th></th>
                    
                </tr>
            </thead>
            <tbody>
                {pms.map((val,index) => (
                    <tr key={index}>
                        
                        <td>{index+1}</td>

                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={() => lead_detail_fun(val.id)}>
                            <p>
                            {val.project_name !== 'undefined' && val.project_name !== null ? val.project_name : '-'}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {
                        val.status_format !== '-' ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                        >
                        {val.status_format}
                        </div> 
                        : '-'}
                        </td>

                        <td>
                        {val.totalTasks !== 'undefined' && val.totalTasks !== null ? val.totalTasks : '-'}
                        </td>

                        <td>
                        {val.reporter_name !== 'undefined' && val.reporter_name !== null ? val.reporter_name : '-'}
                        </td>

                        <td>
                        {val.duration !== 'undefined' && val.duration !== null ? val.duration : '-'}
                        </td>
                        
                         <td>
                          {val.created_by_name}
                        </td>

                        <td>
                        <Dropdown align="end">
                    <Dropdown.Toggle className={styles.list_drp}>
                    Action
                    </Dropdown.Toggle>
              
                    <Dropdown.Menu className={styles.list_drp_menu}>
                      <Dropdown.Item onClick={()=>edit_fun(val.id)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={()=>assign_fun(val.id)}>Assign Team</Dropdown.Item>
                      <Dropdown.Item onClick={()=>upload_attach(val.id)}>Upload Attachment</Dropdown.Item>
                       <Dropdown.Item onClick={()=>update_status_fun(val.id)}>Update Status</Dropdown.Item>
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
        upload_attachment &&
        <UploadAttachmentModal
        show={upload_attachment}
        onHide={()=>setUpload_attachment(false)}
        proj_id={proj_id}
        setToast_show={setToast_show}
        setApi_del_ter_msg={setApi_del_ter_msg}
        setColor={setColor}/>
      }
      
      {
              edit_modal &&
              <EditPMS
              show={edit_modal}
              onHide={()=>setEdit_modal(false)}
              project_id={proj_id}
              setToast_show={setToast_show}
              setToast_msg={setApi_del_ter_msg}
              setColor={setColor}/>
          }

      {
        assign_modal &&
        <AssignTeamModal
        show={assign_modal}
        onHide={()=>setAssign_modal(false)}
        proj_id={proj_id}
        setToast_show={setToast_show}
        setApi_del_msg={setApi_del_ter_msg}
        setColor={setColor}/>
      }

      {
        update_status &&
        <UpdateProjectStatus
        show={update_status}
        onHide={()=>setUpdate_status(false)}
        proj_id={proj_id}
        setToast_show={setToast_show}
        setApi_del_msg={setApi_del_ter_msg}
        setColor={setColor}/>
      }

    {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_ter_msg}
    color={color}/>
    }
    </>
    :
    <Loader/>
}
    </>
  )
}


export default ListPMS
