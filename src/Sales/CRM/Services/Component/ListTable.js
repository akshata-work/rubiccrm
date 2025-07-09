import React, { lazy, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../../../SuperAdmin/CommonComponent/NoDataFound';

//Icons
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { useSelector } from 'react-redux';
import { AddPayScale } from '../../../../CommonData/AddPayScale';

import { RiIndeterminateCircleLine } from "react-icons/ri";
import { GetServiceList } from '../GetServiceList';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';



const EditModal = lazy(() => import('../Modals/EditModal'));
const TerminationModal = lazy(() => import('../Modals/TerminationModal'));
const DeleteModal = lazy(() => import('../Modals/DeleteModal')) ;
const MessageToast = lazy(() => import('../../../../SuperAdmin/CommonComponent/MessageToast'));

function ListTable({add_check,setAdd_check}) {
      
          const [serviceData,setServicedata] = useState([])
          const [orignalService,setOrignalService] = useState([])
          const [edit_modal,setEdit_modal] = useState(false);
          const [termination_modal,setTermination_modal] = useState(false);
          const [del_modal,setDel_modal] = useState(false);
      
          useEffect(()=>{
            setAdd_check(false)
            //Status will be coming as 1 or 0 from the api need to convert it to Actve and InActive
            getData()
            
          },[edit_modal,termination_modal,del_modal,add_check])
          
          const auth_token = useSelector((state)=>state.crm_authData.token)
          const reg_id = useSelector((state)=>state.crm_authData.reg_id)
          const getData = async() =>
          {
            try
            {
              const res_data = await GetServiceList(auth_token,reg_id)
              //console.log('res_data_list:',res_data)
              if(res_data.status === '1')
              {
                const data = res_data.data.map((val)=>({
                  ...val,
                  starting_date_format: val.starting_date && val.starting_date !== "Invalid date" ? 
                                        format(new Date(val.starting_date),'dd-MM-yyyy') : '-',
                  terminated_val: val.is_terminated !== 'undefined' && val.is_terminated !== null ? 
                                  val.is_terminated === 1 ? 'Yes' : 'No' : '-'
                }))
                setServicedata(data)
                setOrignalService(data)
              }
              else
              {
                setServicedata([])
                setOrignalService([])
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
          const sortedService = GetTableSortColumn(serviceData,column,sortConfig, setSortConfig)
          setServicedata(sortedService);
          };
           //Search bar
              const [search_val,setSearch_val] = useState('')
          
              const onHandle_fun = (e) =>
              {
                  setSearch_val(e.target.value)
  
                  if(e.target.value !== '')
                  {
                      const filteredData = orignalService.filter((val)=>
                      val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.cost?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.starting_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.pay_cycle?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.terminated_val?.toLowerCase().includes(e.target.value.toLowerCase())
                      )
                      setServicedata(filteredData)
                  }
                  else
                  {
                    setServicedata(orignalService)
                  }
                  
              }

    //Paycycle
    const pay_cycle_arr = AddPayScale
    
    const getPayCycle = (id) =>
    {
      if(pay_cycle_arr.length !== 0)
      {
        const result = pay_cycle_arr.filter((val)=>val.value === id)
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
   
    //Common service id
    const [service_id,setService_id] = useState()
    //Edit
    const edit_fun = (id) =>
    {
      setService_id(id)
      setEdit_modal(true);
    }

    //Termination
    //Toast
    const [toast_show,setToast_show] = useState(false)
    const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
    const [color,setColor] = useState('')

    const termination_fun = (id) =>
    {
      setService_id(id);
      setTermination_modal(true)
    }

    //Delete
    const del_fun = (id) => 
    {
      setService_id(id);
      setDel_modal(true)
    }

     //Detail Page
     const navigate = useNavigate()
     const detail_fun = (id) =>
     {
         navigate('/cilent-details',{
             state:{
                 client_id: id
             }
          })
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
          serviceData.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
              <tr>
                 <th></th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Service <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_name')}/>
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
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Starting Date <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('starting_date_format')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('starting_date_format')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Pay <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('pay_cycle')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('pay_cycle')}/>
                              </div>
                      </div>
                  </th>

                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Term <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('terminated_val')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('terminated_val')}/>
                              </div>
                      </div>
                  </th>

                  <th></th>
              </tr>
          </thead>
          <tbody>
              {serviceData.map((val,index) => (
                  <tr key={index}>
                      <td>{index+1}</td>
                      <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.client_id)}>
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                        </div>
                                                   
                        </td>
                      <td>
                      {val.service_name ? val.service_name : '-'}
                          
                      </td>

                      <td>
                      {val.cost !== 'undefined' && val.cost !== null ? `₹ ${val.cost}` : '-'}
                      </td>

                      <td>
                      {val.starting_date_format}
                      </td>

                      <td>
                      {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : '-'}
                      </td>

                      <td style={{color: val.is_terminated === 1 ? 'green' : '#dc3545'}}>
                      {val.terminated_val}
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

                          {/* Termination */}
                          <div className='action_view_edit_del_div action_view_del_ter_div' 
                               onClick={()=>termination_fun(val.id)}>
                             <RiIndeterminateCircleLine />
                             <div className='action_text_div'>
                              Terminate
                             </div>
                          </div>

                           {/* Delete */}
                           <div className='action_view_edit_del_div action_view_del_ter_div'
                                onClick={()=>del_fun(val.id)}>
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
      edit_modal &&
      <EditModal
      show={edit_modal}
      onHide={() => setEdit_modal(false)}
      service_id={service_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
    }

    {
      termination_modal &&
      <TerminationModal
      show={termination_modal}
      onHide={() => setTermination_modal(false)}
      service_id={service_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
    }

    {
      del_modal &&
      <DeleteModal
      show={del_modal}
      onHide={() => setDel_modal(false)}
      service_id={service_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
    }

    {/* Toast */}
    {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_ter_msg}
     color={color}/>
    }
    </>
  )
}

export default ListTable
