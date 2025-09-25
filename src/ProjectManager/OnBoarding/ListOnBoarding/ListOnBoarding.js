import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import Loader from '../../../CommonComponents/Loader';

import { format } from 'date-fns';
import CapitalizeFirstLetter from '../../../CommonFunctions/CapitalizeFirstLetter';
import { GetOnBoardingList } from './GetOnBoardingList';
import { useNavigate } from 'react-router-dom';
import AttachmentModal from './AttachmentModal';
import { GrAttachment } from "react-icons/gr";

function ListOnBoarding() {
   const [leads,setLeads] = useState([])
           const [orignalLeads,setOrignalLeads] = useState([])
         
           useEffect(()=>{
               //API
               getData()
           },[])
            
           const auth_token = useSelector((state)=>state.crm_authData.token)
            const [loading,setLoading] = useState(false)
   
           const getData = async() =>
           {
               //console.log('page_id:',page_id)
               //console.log(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`)
               try
               {
               const res_data = await GetOnBoardingList(auth_token)
               console.log('res_data:',res_data)
               if(res_data.status === '1')
               {
                   //console.log(res_data)
                   const data = res_data.data.map((val)=>({
                     ...val,
                     client_name_str: val.client !== 'undefined' && val.client !== null && Object.keys(val.client).length > 0 ?
                                      val.client.company_name : '-',
                     onboarding_date_format: val.onboarding_date ?
                                              format(new Date(val.onboarding_date),'dd-MM-yyyy'): '-', 
                      status_str: val.status !== 'undefined' && val.status !== null ?
                                  val.status === 1 ? 'Active' : 'In Active': '-',
                      upload_sort_format: (val.agreement_file || val.document_file) ?
                                      `${val.agreement_file ? `${val.agreement_file},` : ''}${val.document_file ? val.document_file : ''}` : '-'  
                   }))
   
                   //console.log('data:',data)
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
                         val.client_name_str?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                         val.onboarding_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                         val.payment_status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                         val.payment_utr?.toLowerCase().includes(e.target.value.toLowerCase())  ||
                         val.status_str?.toLowerCase().includes(e.target.value.toLowerCase())  ||
                         val.agreement_file?.toLowerCase().includes(e.target.value.toLowerCase())  ||
                         val.document_file?.toLowerCase().includes(e.target.value.toLowerCase()) 
                        )
                         
                        //console.log('filtered_data:',filtered_data)
                        setLeads(filtered_data) //updating the leads data
                       }
                       else //When searchbar is empty
                       {
                        setLeads(orignalLeads) //updating the leads data
                       }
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
    //Attachment
          const [attachment_modal,setAttachment_modal] = useState(false)
          const [attachment_agree,setAttachment_agree] = useState('')
          const [attachment_doc,setAttachment_doc] = useState('')
          const open_attachment = (agree,doc) =>
          {
              setAttachment_modal(true)
              setAttachment_agree(agree)
              setAttachment_doc(doc)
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
                                   <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client_name_str')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client_name_str')}/>
                                   </div>
                           </div>
                       </th>
                       <th>
                       <div className='d-flex gap-2 align-items-center'>
                               Onboarding Date <div className='d-flex gap-0 flex-column'>
                                   <FaAngleUp className={styles.list_angle} onClick={() => handleSort('onboarding_date_format')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('onboarding_date_format')}/>
                                   </div>
                           </div>
                       </th>
   
                       <th>
                       <div className='d-flex gap-2 align-items-center'>
                               Payment Status <div className='d-flex gap-0 flex-column'>
                                   <FaAngleUp className={styles.list_angle} onClick={() => handleSort('payment_status')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('payment_status')}/>
                                   </div>
                           </div>
                       </th>
   
                       <th>
                       <div className='d-flex gap-2 align-items-center'>
                               Payment UTR <div className='d-flex gap-0 flex-column'>
                                   <FaAngleUp className={styles.list_angle} onClick={() => handleSort('payment_utr')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('payment_utr')}/>
                                   </div>
                           </div>
                       </th>

                       <th>
                       <div className='d-flex gap-2 align-items-center'>
                               Attachment <div className='d-flex gap-0 flex-column'>
                                   <FaAngleUp className={styles.list_angle} onClick={() => handleSort('upload_sort_format')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('upload_sort_format')}/>
                                   </div>
                           </div>
                       </th>

                       <th>
                       <div className='d-flex gap-2 align-items-center'>
                               Status <div className='d-flex gap-0 flex-column'>
                                   <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_str')}/>
                                   <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_str')}/>
                                   </div>
                           </div>
                       </th>
                       
                   </tr>
               </thead>
             <tbody>
                 {leads.map((lead,index) => (
                     <tr key={index}>
                          <td>{index+1}</td>
                         <td>
                          {
                            lead.client_name_str !== '-' ?
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                               onClick={() => client_detail_fun(lead.client_id)}>
                            {lead.client_name_str}
                          </div>
                          :
                          '-'
                          }
                          
                             
                         </td>
                         <td>
                         {lead.onboarding_date_format}
                             
                         </td>
   
                         <td>
                         {lead.payment_status !== 'undefined' && lead.payment_status !== null ? CapitalizeFirstLetter(lead.payment_status) : '-'}
                             
                         </td>

                         <td>
                         {lead.payment_utr ? lead.payment_utr : '-'}
                             
                         </td>

                         <td>
                        {
                          (lead.agreement_file || lead.document_file) ? 
                          <div className={styles.task_tbl_date_attahment_main_div} 
                               style={{cursor: 'pointer'}} 
                               onClick={()=>open_attachment(lead.agreement_file,lead.document_file)}
                               >
                            <GrAttachment/>  View Attachment
                          </div>
                         : 
                         '-'}
                            
                        </td>

                         <td>
                           {lead.status_str}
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
   {
           attachment_modal &&
       <AttachmentModal
        show={attachment_modal}
        onHide={()=>setAttachment_modal(false)}
        attachment_agree={attachment_agree}
        attachment_doc={attachment_doc}/>
       }
           </>
           :
           <Loader/>
       }
     </>
     )
}

export default ListOnBoarding
