import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';

import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';

import {format} from 'date-fns'
import { AddUserRole } from '../../CommonData/AddUserRole';
import { useReactToPrint } from 'react-to-print';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import ExportLayout from './ExportLayout/ExportLayout';
import MessageToast from '../CommonComponent/MessageToast';
import DeleteModal from './DeleteModal';
import UpdateStatusModal from './UpdateStatusModal';


const AddModal =lazy(()=>import('./AddModal')) ;
const EditModal =lazy(()=>import('./EditModal')) ;

function Users() {

      //Token
      const auth_token = useSelector((state)=>state.crm_authData.token)
  
      const [users,setUsers] = useState([])
      const [orignalUser,setOrignalUser] = useState([])
      const [loading,setLoading] = useState(false)
      //Add Modal
      const [add_modal,setAdd_modal] = useState(false)

      //Edit Modal
      const [edit_modal,setEditModal] = useState(false)

      const [status_modal,setStatus_modal] = useState(false)
      const [del_modal,setDel_modal] = useState(false)

      useEffect(()=>{
        getUserData()
          
      },[add_modal,edit_modal,status_modal,del_modal])

      const getUserData = async () =>
      {
        try
        {
             const res_data = await GetUserList(auth_token)
             //console.log('res_data:',res_data)
             if(res_data.status === '1')
            {
              const data = res_data.data.map((val)=>({
                ...val,
                user_role_format : val.user_role ? get_user_role(val.user_role) : '-',
                joining_date_format : val.joining_date ? format(new Date(val.joining_date),'dd-MM-yyyy') : '-'
              }))
                setUsers(data)
                setOrignalUser(data)
                setLoading(true)
            }
            else
            {
                setUsers([])
                setOrignalUser([])
            }
        }
        catch(error)
        {
            console.error('API error:',error)
        }
      }
     
  
      //Sorting
      const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
      const handleSort = (column) => {
      const sortedLeads = GetTableSortColumn(users,column,sortConfig, setSortConfig)
      setUsers(sortedLeads);
      };
  
  
      //Search bar
       const [search_val,setSearch_val] = useState('')
            
       const onHandle_fun = (e) =>
      {
        setSearch_val(e.target.value)
        if(e.target.value !== '')
        {
            const filteredData = orignalUser.filter((val)=>
                val.first_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.last_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.email?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.mobile_number?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.user_role_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.joining_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) 
            )
            setUsers(filteredData)
        }
        else
        {
            setUsers(orignalUser)
        }
      }

    //User Role
    const user_role_arr = AddUserRole
    const get_user_role = (rol_name) =>
    {
       if(user_role_arr.length !== 0)
       {
        const result = user_role_arr.filter((val)=> val.value === rol_name)
        if(result.length !== 0)
        {
            return result[0].name
        }
        else
        {
            return '-'
        }
       }
    }

    //Edit
      //Toast
                 const [toast_show,setToast_show] = useState(false)
                 const [api_del_msg,setApi_del_msg] = useState('')
                 const [color,setColor] = useState('')
    const [edit_id,setEdit_id] = useState()
    const edit_modal_fun = (id) =>
    {
        setEdit_id(id)
        setEditModal(true)
    }

    //Export
    const contentRef = useRef(null)
    const export_user_tbl = useReactToPrint({
        contentRef: contentRef,
        documentTitle: 'User List'
    })
    
    const [num_id,setNum_id] = useState()
    const get_num = (index) =>
    {
      if(num_id !== index)
      {
        setNum_id(index)
      }
      else
      {
        setNum_id()
      }
      
    }


    const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

  //Update Status
  const update_status = (id) =>
  {
     setEdit_id(id)
     setStatus_modal(true)
  }

  //Delete
  const  delete_user = (id) =>
  {
    setEdit_id(id)
    setDel_modal(true)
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
         <InputGroup className={`${styles.top_search_bar} ${styles.user_top_search_bar}`}>
        <InputGroup.Text>
        <IoSearch style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
        onKeyDown={(e)=>onkey_down(e)}
        style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search User"
          />
      </InputGroup>


         </div>

         {/* Export,Add */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            {/* Filter */}
            <div>
                <button className='tbl_filter_btn'
                        onClick={()=>export_user_tbl()}
                        style={{pointerEvents: users.length !== 0 ? 'auto' : 'none'}}>
                  Export
                </button>
            </div>
        

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>setAdd_modal(true)}>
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
            users.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                           First Name <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('first_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('first_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Last Name <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('last_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('last_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Email <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('email')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('email')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Mobile <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile_number')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile_number')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                           Role <div className='d-flex gap-0 flex-column'>
                              {/* last_login This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('user_role_format')}/> 
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('user_role_format')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                           Joining Date <div className='d-flex gap-0 flex-column'>
                              {/* last_login This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('joining_date_format')}/> 
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('joining_date_format')}/>
                                </div>
                        </div>
                    </th>
                  
                  <th></th>
                    
                </tr>
            </thead>
            <tbody>
                {users.map((val,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={()=>edit_modal_fun(val.id)}>
                                <p>
                            {val.first_name !== 'undefined' && val.first_name !== null ? val.first_name : '-'}
                            </p>
                            </div>
                            
                        </td>
                        <td>
                        {val.last_name !== 'undefined' && val.last_name !== null ? val.last_name : '-'}
                            
                        </td>
                        <td>
                        {val.email !== 'undefined' && val.email !== null ? val.email : '-'}
                        </td>
                       
                        <td>
                        {val.mobile_number !== 'undefined' && val.mobile_number !== null ? 
                        <span onClick={()=>get_num(index)}
                              style={{cursor: 'pointer'}}>
                          {num_id === index ? val.mobile_number : '**********'}  
                        </span>
                         : '-'}
                        </td>

                        <td>
                        {val.user_role_format}
                        </td>

                        <td>
                        {val.joining_date_format}
                            
                        </td>
                        
                         <td>
                             <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Action
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>update_status(val.id)}>Update Status</Dropdown.Item>
        <Dropdown.Item onClick={()=>delete_user(val.id)}>Delete</Dropdown.Item>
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
        add_modal &&
        <AddModal 
         show={add_modal}
         onHide={()=>setAdd_modal(false)}
         setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }
     
     {
        edit_modal &&
        <EditModal
         show={edit_modal}
         onHide={()=>setEditModal(false)}
         edit_id={edit_id}
         setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
     }
     
     {
      status_modal &&
      <UpdateStatusModal
      show={status_modal}
      onHide={() => setStatus_modal(false)}
      user_id={edit_id}
      setApi_del_ter_msg={setApi_del_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
    }

     {
      del_modal &&
      <DeleteModal
      show={del_modal}
      onHide={() => setDel_modal(false)}
      user_id={edit_id}
      setApi_del_ter_msg={setApi_del_msg}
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

    
      {/* End of Modal */}

      {/* Export */}
            <div className={styles.print_content} ref={contentRef}>
             <ExportLayout users={users}/>
            </div>
        </>
        :
        <Loader/>
    }
    </>
  )
}

export default Users
