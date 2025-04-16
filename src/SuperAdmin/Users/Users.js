import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';

import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';

import {format} from 'date-fns'
import { AddUserRole } from '../../CommonData/AddUserRole';
import { useReactToPrint } from 'react-to-print';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import ExportLayout from './ExportLayout/ExportLayout';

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

      useEffect(()=>{
        getUserData()
          
      },[add_modal,edit_modal])

      const getUserData = async () =>
      {
        try
        {
             const res_data = await GetUserList(auth_token)
             //console.log('res_data:',res_data)
             if(res_data.status === '1')
            {
                setUsers(res_data.data)
                setOrignalUser(res_data.data)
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
     
      const [selectedRows, setSelectedRows] = useState([]);
      const [selectAll, setSelectAll] = useState(false);
      const handleHeaderCheckbox_fun = () => {
          handleHeaderCheckbox(users,setSelectedRows,selectAll)
          setSelectAll(!selectAll);
      };
  
      const handleRowCheckbox_fun = (id) => {
          handleRowCheckbox(id,setSelectedRows)
          setSelectAll(false);  // Uncheck header checkbox
      };
  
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
                val.user_role?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.joining_date?.toLowerCase().includes(e.target.value.toLowerCase()) 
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
        return result[0].name
       }
    }

    //Edit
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
                <button className={`${styles.crm_export_btn} tbl_filter_btn`}
                        onClick={()=>export_user_tbl()}>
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
                    <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox_fun}
                        />
                    </th>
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('user_role')}/> 
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('user_role')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                           Joining Date <div className='d-flex gap-0 flex-column'>
                              {/* last_login This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('joining_date')}/> 
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('joining_date')}/>
                                </div>
                        </div>
                    </th>

                    <th>User Status</th>
                </tr>
            </thead>
            <tbody>
                {users.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={()=>edit_modal_fun(val.id)}>
                                <p>
                            {val.first_name !== 'undefined' && val.first_name !== null ? val.first_name : ''}
                            </p>
                            </div>
                            
                        </td>
                        <td>
                        {val.last_name !== 'undefined' && val.last_name !== null ? val.last_name : ''}
                            
                        </td>
                        <td>
                        {val.email !== 'undefined' && val.email !== null ? val.email : ''}
                        </td>
                       
                        <td>
                        {val.mobile_number !== 'undefined' && val.mobile_number !== null ? val.mobile_number : ''}
                        </td>

                        <td>
                        {val.user_role !== 'undefined' && val.user_role !== null ? get_user_role(val.user_role) : ''}
                        </td>

                        <td>
                        {val.joining_date !== 'undefined' && val.joining_date !== null ?
                                format(new Date(val.joining_date),'MM-dd-yyyy') : ''}
                            
                        </td>
                        
                        <td>
                        <Form.Check // prettier-ignore
                         type="switch"
                         className={styles.user_switch}
                         checked={val.status !== 'undefined' && val.status !== null ? 
                                  val.status === 1 ? true : false : false}
                         />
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
         onHide={()=>setAdd_modal(false)}/>
      }
     
     {
        edit_modal &&
        <EditModal
         show={edit_modal}
         onHide={()=>setEditModal(false)}
         edit_id={edit_id}
         />
     }
      {/* End of Modal */}

      {/* Export */}
            <div className={styles.print_content} ref={contentRef}>
             <ExportLayout/>
            </div>
        </>
        :
        <Loader/>
    }
    </>
  )
}

export default Users
