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
import GetTaskTemplateList from '../GetTaskTemplateList';



const Edit =lazy(()=>import('../Modals/Edit'));
const Delete =lazy(()=>import('../Modals/Delete')) ;
const MessageToast =lazy(()=>import('../../../CommonComponent/MessageToast')) ;

function ListTable({task_check,setTask_check}) {
 
      
          const [data,setData] = useState([])
          const [orignalDept,setOrignalDept] = useState([])
          const [editModal,setEditModal] = useState(false)
          const [deleteModal,setDeleteModal] = useState(false)

          const dummy_data = [
            {
              id: 1,
              name: 'Seo Task',
              desc: 'Seo related issue',
              status_name: 'Pending'
            },
            {
              id: 2,
              name: 'Digital Marketing',
              desc: 'Digital Marketing related issue',
              status_name: 'Pending'
            }
          ]

          useEffect(()=>{
            setTask_check(false)
            setData(dummy_data)
            setOrignalDept(dummy_data)
            //Status will be coming as 1 or 0 from the api need to convert it to Actve and InActive
            //API
            //getFetchData()
          },[task_check,editModal,deleteModal])
          
          const auth_token = useSelector((state)=>state.crm_authData.token)
          // const getFetchData = async() =>
          // {
          //   try
          //               {
          //                 const res_data = await GetTaskTemplateList(auth_token)
          //                 //console.log('res_data_dept_list:',res_data)
          //                 if(res_data.status === '1')
          //                 {
          //                   const data = res_data.data.map((val)=>({
          //                     ...val,
          //                     status_name: val.status ? val.status === 1 ? 'Active' : 'In Active' : '-'
          //                   }))
          //                   setData(data)
          //                   setOrignalDept(data)
          //                 }
          //                 else
          //                 {
          //                   setData([])
          //                   setOrignalDept([])
          //                 }
          //               }
          //               catch(error)
          //               {
          //                   console.error('Application errors:',error)
          //               }
          // }
         
      
          //Sorting
          const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
      
          const handleSort = (column) => {
          const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
          setData(sortedData);
          };
           //Search bar
              const [search_val,setSearch_val] = useState('')
          
              const onHandle_fun = (e) =>
              {
                  setSearch_val(e.target.value)
  
                  if(e.target.value !== '')
                  {
                      const filteredData = orignalDept.filter((val)=>
                      val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.desc?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.status_name?.toLowerCase().includes(e.target.value.toLowerCase()) 
                      )
                      setData(filteredData)
                  }
                  else
                  {
                    setData(orignalDept)
                  }
                  
              }
    
   //Edit 
   const [task_id,setTask_id] = useState()
   const edit_fun = (id) =>
   {
    // setTask_id(id)
    // setEditModal(true)
   }

   //delet Fun
   //Toast
       const [toast_show,setToast_show] = useState(false)
       const [api_del_msg,setApi_del_msg] = useState('')
       const [color,setColor] = useState('')

   const delete_fun = (id) =>
   {
    // setTask_id(id)
    // setDeleteModal(true)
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
        placeholder="Search Task Templates"
        />
    </InputGroup>
       </div>


    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          data.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
              <tr>
                  <th></th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Description <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('desc')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('desc')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Status <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_name')}/>
                              </div>
                      </div>
                  </th>

                  <th></th>
              </tr>
          </thead>
          <tbody>
              {data.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                          <div className={styles.list_info_img_div}>
                             
                          {val.name !== 'undefined' && val.name !== null ? val.name : '-'}
                          </div>
                          
                      </td>
                      <td>
                      {val.desc !== 'undefined' && val.desc !== null ? val.desc : '-'}
                          
                      </td>
                      <td>
                      {val.status_name !== 'undefined' && val.status_name !== null ? val.status_name : '-'}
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
     task_id={task_id}
     setApi_del_msg={setApi_del_msg}
     setToast_show={setToast_show}
     setColor={setColor}/>
  }  

      {
    deleteModal &&
    <Delete
     show = {deleteModal}
     onHide={()=>setDeleteModal(false)}
     task_id={task_id}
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
