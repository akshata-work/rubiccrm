import React, { lazy, useContext, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import {  Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';

import NoDataFound from '../../../../SuperAdmin/CommonComponent/NoDataFound';
import { format } from 'date-fns';
import { ServerListContext } from '../../ListServer';
import { GetDate7or15DaysDiff } from '../../../../CommonFunctions/GetDate7or15DaysDiff';
import MessageToast from '../../../../SuperAdmin/CommonComponent/MessageToast';
import { ServerType } from '../../../../CommonData/ServerType';



const AddModal = lazy(()=>import('./AddModal')) ;
const EditModal = lazy(()=>import('./EditModal')) ;
const DeleteModal = lazy(()=>import('../../DeleteModal')) ;

function Section2({getListServer,dateRange,setDateRange}) {
    const {add_modal,setAdd_modal,edit_modal,setEdit_modal,delete_modal,setDelete_modal} = useContext(ServerListContext)

    const [server,setServer] = useState([])
    const [originalServer,setOriginalServer] = useState([])
    // const [add_modal,setAdd_modal] = useState(false)
    // const [edit_modal,setEdit_modal] = useState(false)
    // const [delete_modal,setDelete_modal] = useState(false)

    useEffect(()=>{
       getDataFun()
        
    },[getListServer,add_modal,edit_modal,delete_modal])

      //Server Type
  const server_type = ServerType

  const getServertype = (id) => 
  {
    if(server_type.length !== 0)
    {
      const result = server_type.filter((val)=>val.value === id)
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
    const getDataFun = async () =>
    {
        const res_data = await getListServer()
        //console.log(res_data)
        if(res_data.status === 1)
            {
                const data = res_data.data.map((val)=>({
                    ...val,
                    server_type_name: val.type !== 'undefined' && val.type !== null ? getServertype(val.type) : '',
                    renewal_date_format: val.renewal_date ? format(new Date(val.renewal_date),'dd-MM-yyyy') : '',
                }))
                setServer(data)
                setOriginalServer(data)
            }
            else
            {
                setServer([])
                setOriginalServer([])
            }
    }
   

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
                val.server_type_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.renewal_cost?.toString().toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.renewal_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.space_gb?.toString().toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.bandwidth_gb?.toString().toLowerCase().includes(e.target.value.toLowerCase())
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
    //Toast
    const [toast_show,setToast_show] = useState(false)
    const [api_del_msg,setApi_del_msg] = useState('')
    const [color,setColor] = useState('')
    const [delete_id,setDelete_id] = useState()
    const delete_fun = (id) =>
    {
        setDelete_id(id)
        setDelete_modal(true)
    }

  const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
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
           onKeyDown={(e)=>onkey_down(e)}
           style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Server"
          />
      </InputGroup>

         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            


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
                   <th></th>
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('server_type_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('server_type_name')}/>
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_date_format')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Space (in GB) <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Bandwidth (in GB) <div className='d-flex gap-0 flex-column'>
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
                         <td>{index+1}</td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => detail_fun(val.id)}>
                                
                                <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : '-'}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.server_type_name !== 'undefined' && val.server_type_name !== null ? val.server_type_name : '-'}
                        </td>

                        <td>
                        {val.renewal_cost !== 'undefined' && val.renewal_cost !== null ? `₹ ${val.renewal_cost}` : '-'}
                        </td>
                        <td>
                        {
                        val.renewal_date_format ? 
                        <div
                        className={styles.list_status_div}
                        style={GetDate7or15DaysDiff(val.renewal_date)}
                    >
                        {val.renewal_date_format}
                    </div> 
                    : '-'}
                            
                        </td>
                        <td>
                        {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : '-'}
                        </td>

                        <td>
                        {val.bandwidth_gb !== 'undefined' && val.bandwidth_gb !== null ? val.bandwidth_gb : '-'}
                            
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
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }

      {
        edit_modal &&
        <EditModal 
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        edit_id = {edit_id}
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }

      {
        delete_modal &&
        <DeleteModal 
        show={delete_modal}
        onHide={()=>setDelete_modal(false)}
        delete_id={delete_id}
        setApi_del_msg={setApi_del_msg}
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
      
      {/* {console.log('list_date_range_section:',dateRange)} */}
      </>
   
  )
}

export default Section2
