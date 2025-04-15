import React, { lazy, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import {  Dropdown, FormSelect, Table } from 'react-bootstrap';
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../../CommonFunctions/GetCheckBoxChecked';

import NoDataFound from '../../CommonComponent/NoDataFound';
import { format } from 'date-fns';
import { useSelector } from 'react-redux';
import Loader from '../../../CommonComponents/Loader';



const AddModal = lazy(()=>import('./AddModal')) ;
const EditModal = lazy(()=>import('./EditModal')) ;
const DeleteModal = lazy(()=>import('./DeleteModal')) ;

function ListPackages() 
{
      //Token 
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)

     const [server_package,setServer_package] = useState([])
        const [originalServerPackage,setOriginalPackage] = useState([])
        const [add_modal,setAdd_modal] = useState(false)
        const [edit_modal,setEdit_modal] = useState(false)
        const [delete_modal,setDelete_modal] = useState(false)
        const [loading,setLoading] = useState(false)
    
        useEffect(()=>{
           getDataFun()
            
        },[add_modal,edit_modal,delete_modal])
        const getDataFun = async () =>
        {
            try
     {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/listPackage?reg_id=${reg_id}`,{
        method: 'GET',
        headers: {
          'x-auth-token': auth_token
        }
       })
       const res_data = await response.json()
       //console.log('res_data:',res_data)
       if(res_data.status === 1)
       {
          setServer_package(res_data.data)
          setOriginalPackage(res_data.data)
          setLoading(true)
       }
       else
       {
        setServer_package([])
        setOriginalPackage([])
       }
     }
     catch(error)
     {
      console.error('Api error:',error)
     }
        }
       
        const [selectedRows, setSelectedRows] = useState([]);
        const [selectAll, setSelectAll] = useState(false);
        const handleHeaderCheckbox_fun = () => {
            handleHeaderCheckbox(server_package,setSelectedRows,selectAll)
            setSelectAll(!selectAll);
        };
    
        const handleRowCheckbox_fun = (id) => {
            handleRowCheckbox(id,setSelectedRows)
            setSelectAll(false);  // Uncheck header checkbox
        };
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedServerPackage = GetTableSortColumn(server_package,column,sortConfig, setSortConfig)
        setServer_package(sortedServerPackage);
        };
    
    
        //Add Modal
        
        //Search bar
        const [search_val,setSearch_val] = useState('')
           
        const onHandle_fun = (e) =>
        {
            setSearch_val(e.target.value)
    
            if(e.target.value !== '')
            {
                const filteredData = originalServerPackage.filter((val)=>
                    val.server_id.toString()?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.package_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.space_gb.toString()?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.bandwidth_gb.toString()?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.cost.toString()?.toLowerCase().includes(e.target.value.toLowerCase())
                )
                setServer_package(filteredData)
            }
            else
            {
                setServer_package(originalServerPackage)
            }
        }
    
        //Edit Modal
        const [edit_id,setEdit_id] = useState()
        
        const edit_fun = (id) =>
        {
            setEdit_id(id)
            setEdit_modal(true)
        }
    
        //Delete
        const [delete_id,setDelete_id] = useState()
        const delete_fun = (id) =>
        {
            setDelete_id(id)
            setDelete_modal(true)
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
           style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Packages"
          />
      </InputGroup>

         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>setAdd_modal(true)}>
                 <FaPlus/> Add
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            server_package.length !== 0 ?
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
                            Server Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('server_id')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('server_id')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Package <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('package_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('package_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Space <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Bandwidth <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('bandwidth_gb')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('bandwidth_gb')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('cost')}/>
                                </div>
                        </div>
                    </th>
                    <th></th>
                    
                </tr>
            </thead>
            <tbody>
                {server_package.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                            <div className={styles.list_info_img_div}>
                                
                                <p>
                            {val.server_id !== 'undefined' && val.server_id !== null ? val.server_id : ''}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.package_name !== 'undefined' && val.package_name !== null ? val.package_name : ''}
                        </td>

                        <td>
                        {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : ''}
                        </td>
                        <td>
                        {val.bandwidth_gb !== 'undefined' && val.bandwidth_gb !== null ? val.bandwidth_gb : ''}  
                        </td>
                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹ ${val.cost}` : ''}
                        </td>
                        
                         <td>
                              <Dropdown align="end">
                              <Dropdown.Toggle className={styles.list_drp}>
                              Action
                              </Dropdown.Toggle>
                        
                              <Dropdown.Menu className={styles.list_drp_menu}>
                                <Dropdown.Item onClick={()=>edit_fun(val.id)}>Edit</Dropdown.Item>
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
      {/* End of List */}

      {/* Modal */}
      {
        add_modal &&
        <AddModal 
        show={add_modal}
        onHide={()=>setAdd_modal(false)}
        />
      }

      {
        edit_modal &&
        <EditModal 
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        edit_id = {edit_id}
        />
      }

      {
        delete_modal &&
        <DeleteModal 
        show={delete_modal}
        onHide={()=>setDelete_modal(false)}
        delete_id={delete_id}
        />
      }
      </>
      :
      <Loader/>
  }
      </>
  )
}

export default ListPackages
