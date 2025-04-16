import React, { lazy, useContext, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import {  Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';

import NoDataFound from '../../../CommonComponent/NoDataFound';
import { format } from 'date-fns';
import { ServerListContext } from '../../ListServer';



const AddModal = lazy(()=>import('./AddModal')) ;
const EditModal = lazy(()=>import('./EditModal')) ;
const DeleteModal = lazy(()=>import('../../DeleteModal')) ;

function Section2({getListServer}) {
    const {add_modal,setAdd_modal,edit_modal,setEdit_modal,delete_modal,setDelete_modal} = useContext(ServerListContext)

    const [server,setServer] = useState([])
    const [originalServer,setOriginalServer] = useState([])
    // const [add_modal,setAdd_modal] = useState(false)
    // const [edit_modal,setEdit_modal] = useState(false)
    // const [delete_modal,setDelete_modal] = useState(false)

    useEffect(()=>{
       getDataFun()
        
    },[getListServer,add_modal,edit_modal,delete_modal])
    const getDataFun = async () =>
    {
        const res_data = await getListServer()
        //console.log(res_data)
        if(res_data.status === 1)
            {
                setServer(res_data.data)
                setOriginalServer(res_data.data)
            }
            else
            {
                setServer([])
                setOriginalServer([])
            }
    }
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const handleHeaderCheckbox_fun = () => {
        //handleHeaderCheckbox(server,setSelectedRows,selectAll)
        if (selectAll) {
            setSelectedRows([]);  // Uncheck all rows
        } else {
            setSelectedRows(server.map((val,index) => val.id)); // Check all rows
        }
        setSelectAll(!selectAll);
    };

    const handleRowCheckbox_fun = (id) => {
        //handleRowCheckbox(id,setSelectedRows)
        setSelectedRows([id]);//adding it to the array
        setSelectAll(false);  // Uncheck header checkbox
    };

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedServer = GetTableSortColumn(server,column,sortConfig, setSortConfig)
    setServer(sortedServer);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
    {
       navigate('/server-details', {
       state: {
        server_id : id
       }
       })
    }

    //Add Modal
    
    //Search bar
    const [search_val,setSearch_val] = useState('')
       
    const onHandle_fun = (e) =>
    {
        setSearch_val(e.target.value)

        if(e.target.value !== '')
        {
            const filteredData = originalServer.filter((val)=>
                val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.type?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.renewal_cost.toString()?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.renewal_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.space_gb.toString()?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.bandwidth_gb.toString()?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setServer(filteredData)
        }
        else
        {
            setServer(originalServer)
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
          placeholder="Search Server"
          />
      </InputGroup>

         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            {/* Filter */}
            <div>
                <button className='tbl_filter_btn'>
                         <PiSlidersHorizontal/> Filter
                </button>
            </div>

            {/* Action */}
            <div>
                <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
                </FormSelect>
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
            server.length !== 0 ?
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
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Server Type <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('type')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('type')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_cost')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Renewal Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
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
                    <th></th>
                    
                </tr>
            </thead>
            <tbody>
                {server.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(val.id)}
                                onChange={() => handleRowCheckbox_fun(val.id)}
                            />
                        </td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => detail_fun(val.id)}>
                                
                                <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.type !== 'undefined' && val.type !== null ? val.type : ''}
                        </td>

                        <td>
                        {val.renewal_cost !== 'undefined' && val.renewal_cost !== null ? `₹ ${val.renewal_cost}` : ''}
                        </td>
                        <td>
                        {
                        val.renewal_date !== 'undefined' && val.renewal_date !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {format(new Date(val.renewal_date),'yyyy-MM-dd')}
                    </div> 
                    : ''}
                            
                        </td>
                        <td>
                        {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : ''}
                        </td>

                        <td>
                        {val.bandwidth_gb !== 'undefined' && val.bandwidth_gb !== null ? val.bandwidth_gb : ''}
                            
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

      {console.log('selectedRows:',selectedRows)}
      </>
   
  )
}

export default Section2
