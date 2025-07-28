import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import Loader from '../../../CommonComponents/Loader';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import { useNavigate } from 'react-router-dom';


const AddOnboarding =lazy(()=> import('./AddOnboarding')) ;
const MessageToast =lazy(()=> import('../../CommonComponent/MessageToast')) ;

//Note 
//In this page on click on the client Name redirecting to client details page this is not there in Onboarding user role

function ListNotOnBoarded() {
    const [leads,setLeads] = useState([])
        const [orignalLeads,setOrignalLeads] = useState([])
    
        useEffect(()=>{
            //API
            getData()
        },[])
         
        const auth_token = useSelector((state)=>state.crm_authData.token)
        const reg_id = useSelector((state)=>state.crm_authData.reg_id)
         const [loading,setLoading] = useState(false)

        const getData = async() =>
        {
            //console.log('page_id:',page_id)
            //console.log(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`)
            try
            {
              //User
              const res_data_user = await GetUserList(auth_token)
                       //console.log('res_data:',res_data)
                      
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}onboarding/not-onboarded/${reg_id}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token' : auth_token
                }
            })

            const res_data = await response.json()
            //console.log('res_data:',res_data)
            if(res_data.status === '1')
            {
                //console.log(res_data)
                const data = res_data.data.map((val)=>({
                  ...val,
                  service_code_str: val.services !== 'undefined' && val.services !== null && val.services.length !== 0 ?
                                     val.services.map((val)=>val.serviceDetail ? val.serviceDetail.service_code : '-').toString() : '',
                  service_code_name: val.services !== 'undefined' && val.services !== null && val.services.length !== 0 ?
                                     val.services.map((val)=>val.serviceDetail ? val.serviceDetail.service_name : '-').toString() : '',
                  status_name: val.status !== 'undefined' && val.status !== null ?
                               val.status === 1 ? 'Active' : 'In Active' : '-',
                  assigned_to_name: val.assigned_to !== 'undefined' && val.assigned_to !== null ?
                                     getUserName(val.assigned_to,res_data_user) : '-',
                  
                })) 

                //console.log('data_formated:',data)
                setLeads(data)
                setOrignalLeads(data) //For search bar
                setLoading(true)
            }
            else
            {
                setLeads([])
            }
          }
          catch(error)
                {
                  console.error('API error:',error)
                }
        }
       
        //User Name
        const getUserName = (id,res_data_user) =>
        {
          if(res_data_user.status === '1')
            {
                if(res_data_user.data.length !== 0)
                  {
                    const result = res_data_user.data.filter((val)=>val.id === parseInt(id))
                    if(result.length !== 0)
                      {
                          return `${result[0].first_name} ${result[0].last_name}`
                      }
                      else
                      {
                          return ''
                      } 
                    
                  }
            }
            else
            {
              return ''
            }
                
           
        }
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedLeads = GetTableSortColumn(leads,column,sortConfig, setSortConfig)
        setLeads(sortedLeads);
        };
         
             //Search bar
                const [search_val,setSearch_val] = useState('')
            
                const onHandle_fun = (e) =>
                {
                    setSearch_val(e.target.value)
                    
                    if(e.target.value !== '')
                    {
                     //Filtering
                     const filtered_data = orignalLeads.filter((val)=>
                      val.company_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.service_code_str?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.assigned_to_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.status_name?.toLowerCase().includes(e.target.value.toLowerCase())  
                     )
                      
                     //console.log('filtered_data:',filtered_data)
                     setLeads(filtered_data) //updating the leads data
                    }
                    else //When searchbar is empty
                    {
                     setLeads(orignalLeads) //updating the leads data
                    }
                }

  //Start OnBoarding
  const [client_id,setClient_id] = useState()
  const [serv_arr,setServ_arr] = useState([])
  const [add_modal,setAdd_modal] = useState(false)
   //Toast
    const [toast_show,setToast_show] = useState(false)
    const [api_del_msg,setApi_del_msg] = useState('')
     const [color,setColor] = useState('')
  const start_onboarding = (id,serv_arr_val) =>
  {
    // console.log('client_id:',id)
    //console.log('service_arr:',serv_arr_val)
    setClient_id(id)
    setServ_arr(serv_arr_val)
    setAdd_modal(true)
  }

  const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

   //Navigate
         const navigate = useNavigate()
    // Detail page
          const client_detail_fun = (id) =>
          {
             navigate('/cilent-details',{
                state:{
                    client_id: id
                }
             })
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
        placeholder="Search Onboardings"
        />
    </InputGroup>


      
       </div>

       

    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          leads.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
   <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Service Code <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_code_str')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_code_str')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Assigned to <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('assigned_to_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('assigned_to_name')}/>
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
              {leads.map((lead,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                        {
                          lead.company_name ?
                         <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                         onClick={() => client_detail_fun(lead.id)}>
                        {lead.company_name}
                            </div>  
                            :
                            '-'
                        }
                      </td>
                      <td>
                      {lead.service_code_str ? 
                         <div className='label_main_div'>
                          {lead.service_code_str}
                          {
                            lead.service_code_name &&
                          <div className='label_text_div'>
                            {lead.service_code_name}
                           </div>
                          }
                          </div>
                        : '-'}
                          
                      </td>

                      <td>
                      {lead.assigned_to_name}
                          
                      </td>
                      <td>
                        {lead.status_name}
                        </td>
                       
                       <td>
                      <button className={`${styles.crm_add_new_btn} tbl_add_btn`}
                              onClick={()=>start_onboarding(
                                           lead.id,
                                           lead.services.map((val)=> val.id)
                                           )}>
                        Start
                      </button>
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

    {/* Modals */}
    {
      add_modal &&
      <AddOnboarding
      show={add_modal}
      onHide={()=>setAdd_modal(false)}
      client_id={client_id}
      serv_arr={serv_arr}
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
        :
        <Loader/>
    }
  </>
  )
}

export default ListNotOnBoarded
