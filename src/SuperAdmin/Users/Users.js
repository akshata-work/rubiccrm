import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import AddModal from './AddModal';
import EditModal from './EditModal';
import NoDataFound from '../CommonComponent/NoDataFound';

function Users() {
   const dummy_users = [
          { id: 1, name: 'Neeraj Shah', role: 'Hotel', dept: 'Marketing', dob: '10 March 1998', last_login: '30 Apr, 2025' },
          { id: 2, name: 'John Doe', role: 'Manager', dept: 'Company', dob: '20 March 1997', last_login: '14 Apr, 2025' },
      ];
  
      const [users,setUsers] = useState([])
      const [orignalUser,setOrignalUser] = useState([])
  
      useEffect(()=>{
          setUsers(dummy_users)
          setOrignalUser(dummy_users)
      },[])
     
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
  
      //Add Modal
      const [add_modal,setAdd_modal] = useState(false)

      //Edit Modal
      const [edit_modal,setEditModal] = useState(false)
      //Search bar
       const [search_val,setSearch_val] = useState('')
            
       const onHandle_fun = (e) =>
      {
        setSearch_val(e.target.value)
        if(e.target.value !== '')
        {
            const filteredData = orignalUser.filter((val)=>
                val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.role?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.dept?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.dob?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.last_login?.toLowerCase().includes(e.target.value.toLowerCase()) 
            )
            setUsers(filteredData)
        }
        else
        {
            setUsers(orignalUser)
        }
      }
  return (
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
                <button className={`${styles.crm_export_btn} tbl_filter_btn`}>
                  Export
                </button>
            </div>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>setAdd_modal(true)}>
                Add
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
                            Name <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Role <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('role')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('role')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Department <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('dept')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('dept')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    DOB <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('dob')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('dob')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Last Login <div className='d-flex gap-0 flex-column'>
                              {/* last_login This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('last_login')}/> 
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('last_login')}/>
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
                                 onClick={()=>setEditModal(true)}>
                                <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </p>
                            </div>
                            
                        </td>
                        <td>
                        {val.role !== 'undefined' && val.role !== null ? val.role : ''}
                            
                        </td>
                        <td>
                        {val.dept !== 'undefined' && val.dept !== null ? val.dept : ''}
                        </td>

                        <td>
                            <div className={styles.list_info_img_div}>
                                <div className={styles.list_img_div}></div>
                                <p>
                                {val.dob !== 'undefined' && val.dob !== null ? val.dob : ''}
                            </p>
                            </div>
                            
                        </td>
                        <td>
                        {val.last_login !== 'undefined' && val.last_login !== null ? val.last_login : ''}
                        </td>
                        <td>
                        <Form.Check // prettier-ignore
                         type="switch"
                         className={styles.user_switch}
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
      <AddModal 
       show={add_modal}
       onHide={()=>setAdd_modal(false)}/>

       <EditModal
        show={edit_modal}
        onHide={()=>setEditModal(false)}/>
      {/* End of Modal */}
    </>
  )
}

export default Users
