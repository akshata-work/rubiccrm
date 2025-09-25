import React, { lazy, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../../CommonComponent/NoDataFound';

//Icons
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { useSelector } from 'react-redux';
import { GetServiceList } from '../GetServiceList';
import GetTwoWordAndDot from '../../../../CommonFunctions/GetTwoWordAndDot';



const Edit =lazy(()=>import('../Modals/Edit'));
const Delete =lazy(()=>import('../Modals/Delete')) ;
const MessageToast =lazy(()=>import('../../../CommonComponent/MessageToast')) ;

function ListTable({add_check,setAdd_check}) {
 
      
          const [deptData,setDeptdata] = useState([])
          const [orignalDept,setOrignalDept] = useState([])
          const [editModal,setEditModal] = useState(false)
          const [deleteModal,setDeleteModal] = useState(false)

          useEffect(()=>{
            setAdd_check(false)
            //Status will be coming as 1 or 0 from the api need to convert it to Actve and InActive
            //API
            getFetchData()
          },[add_check,editModal,deleteModal])
          
          const auth_token = useSelector((state)=>state.crm_authData.token)
          const reg_id = useSelector((state)=>state.crm_authData.reg_id)
          const getFetchData = async() =>
          {
            try
                        {
                          const res_data = await GetServiceList(auth_token,reg_id)
                          //console.log('res_data_serv_list:',res_data)
                          if(res_data.status === '1')
                          {
                            const data = res_data.data.map((val)=>({
                              ...val,
                              department_names_str: val.department_names !== 'undefined' && val.department_names !== null ?
                                                    val.department_names.toString() : '-',//converting array to string
                              sub_service_name_defined: val.is_parent !== 'undefined' && val.is_parent !== null ?
                                                        val.is_parent === 0 ? 
                                                        val.parent_service_name ? val.parent_service_name : '-' : 
                                                        val.service_name ? val.service_name : '-' : '-'
                            }))
                            setDeptdata(data)
                            setOrignalDept(data)
                          }
                          else
                          {
                            setDeptdata([])
                            setOrignalDept([])
                          }
                        }
                        catch(error)
                        {
                            console.error('Application errors:',error)
                        }
          }
         
      
          //Sorting
          const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
      
          const handleSort = (column) => {
          const sortedDept = GetTableSortColumn(deptData,column,sortConfig, setSortConfig)
          setDeptdata(sortedDept);
          };
           //Search bar
              const [search_val,setSearch_val] = useState('')
          
              const onHandle_fun = (e) =>
              {
                  setSearch_val(e.target.value)
  
                  if(e.target.value !== '')
                  {
                      const filteredData = orignalDept.filter((val)=>
                      val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.sub_service_name_defined?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.service_code?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.department_names_str?.toLowerCase().includes(e.target.value.toLowerCase())
                      )
                      setDeptdata(filteredData)
                  }
                  else
                  {
                    setDeptdata(orignalDept)
                  }
                  
              }
    
   //Edit 
   const [dept_id,setDept_id] = useState()
   const edit_fun = (id) =>
   {
    setDept_id(id)
    setEditModal(true)
   }

   //delet Fun
   //Toast
       const [toast_show,setToast_show] = useState(false)
       const [api_del_msg,setApi_del_msg] = useState('')
       const [color,setColor] = useState('')
   const delete_fun = (id) =>
   {
    setDept_id(id)
    setDeleteModal(true)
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
    <div className={`${styles.top_bar_main_div} ps-0 pe-0`}>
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
        placeholder="Search Services"
        />
    </InputGroup>
       </div>


    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          deptData.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
              <tr>
                  <th></th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Service Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Parent Service <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('sub_service_name_defined')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('sub_service_name_defined')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Service Code <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_code')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_code')}/>
                              </div>
                      </div>
                  </th>

                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Department Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('department_names_str')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('department_names_str')}/>
                              </div>
                      </div>
                  </th>

                  <th></th>
              </tr>
          </thead>
          <tbody>
              {deptData.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                          <div className={styles.list_info_img_div}>
                             
                          {val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : '-'}
                          </div>
                          
                      </td>
                      <td style={{color: 'green'}}>
                      {val.sub_service_name_defined !== 'undefined' && val.sub_service_name_defined !== null ? val.sub_service_name_defined : '-'}
                          
                      </td>

                      <td>
                      {val.service_code !== 'undefined' && val.service_code !== null ? val.service_code : '-'}
                          
                      </td>

                      <td>
                      {val.department_names_str !== 'undefined' && val.department_names_str !== null ? 
                       GetTwoWordAndDot(val.department_names_str) : '-'}
                      </td>

                      
                      <td>
                        <div className={styles.dept_serv_action_main_div}>

                           {/* Edit */}
                           <div className='action_view_edit_del_div'
                                onClick={()=>edit_fun(val.id)}>
                             <FaRegEdit/>
                             <div className='action_text_div'>
                              Edit
                             </div>
                          </div>

                           {/* Delete */}
                           <div className='action_view_edit_del_div action_view_del_ter_div'
                                onClick={()=>delete_fun(val.id)}>
                             <RiDeleteBinLine/>
                             <div className='action_text_div'>
                              Delete
                             </div>
                          </div>
                        </div>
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
    editModal &&
    <Edit
     show = {editModal}
     onHide={()=>setEditModal(false)}
     dept_id={dept_id}
     setApi_del_msg={setApi_del_msg}
     setToast_show={setToast_show}
     setColor={setColor}/>
  }  

      {
    deleteModal &&
    <Delete
     show = {deleteModal}
     onHide={()=>setDeleteModal(false)}
     dept_id={dept_id}
     setApi_del_msg={setApi_del_msg}
     setToast_show={setToast_show}
     setColor={setColor}/>
  }


    {/* Toast */}
    {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_msg}
    color={color}/>
    }

    </>
  )
}

export default ListTable
