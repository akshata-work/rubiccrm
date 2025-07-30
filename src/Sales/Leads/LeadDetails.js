import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Leads/LeadDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';

import { Col, Dropdown, Form, FormSelect, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { AddLeadTag } from '../../CommonData/AddLeadTag';

import {format, isToday, isTomorrow} from 'date-fns'
import { GetLeadsAPIData } from './GetLeadsAPIData';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';

import MainUpdateStatusModal from './UpdateStatusModal/MainUpdateStatusModal';
import useLeadStatus from '../../CustomHooks/useLeadStatus';
import Loader from '../../CommonComponents/Loader';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import { FaRegEdit } from 'react-icons/fa';
import { StateList } from '../../CommonData/StateList';
import { CountryList } from '../../CommonData/CountryList';

function LeadDetails() {
   const navigate = useNavigate()

   const location = useLocation()
   const [lead_id,setLead_id] = useState()
   const [lead_data,setLead_data] = useState({})
   const [status_update_check,setStatus_update_check] = useState(false)
   useEffect(()=>{
    setStatus_update_check(false)//update another time
    if(location.state !== null)
    {
      const {lead_id} = location.state;
      if(lead_id !== '')
      {
        setLead_id(lead_id)
        get_lead_fun(lead_id)
      }
    }
    else
    {
      navigate('/view-leads')
    }
   },[location,status_update_check])
  
   //Token
   const auth_token = useSelector((state) => state.crm_authData.token)
   const [loading,setLoading] = useState(false)
   const [meeting_data,setMeeting_data] = useState([])
   const [timeline_data,setTimeline_data] = useState([])

   const get_lead_fun = async (id) =>
   {
     const res_data = await GetLeadsAPIData(id,auth_token)
     //console.log('res_data_details:',res_data)
     if(res_data.status === '1')
     {
      setLoading(true)//disable loader
      setLead_data(res_data.data.lead)//Lead Information
      setTimeline_data(res_data.data.timeline)//Time line
      setMeeting_data(res_data.data.meetings)
     }
     else
     {
      setLead_data({})
      navigate('/view-leads')
     }
   }


   //Edit Page
   const edit_fun = () =>
   {
    navigate('/edit-lead',{
      state:{
        edit_id: lead_data.id
      }
    })
   }


  //Lead Status
  const lead_status = useLeadStatus()
  //console.log(lead_status)

  //Lead Tag
  const lead_tag = AddLeadTag

  

  //Get Lead Tag
  const get_lead_tag = (id_val) =>
  {
    
    if(lead_tag.length !== 0)
      {
        const result = lead_tag.filter((val)=>val.value === id_val)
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

  //Lead Status
  const get_status = (id_val) =>
  {
    
     if(lead_status.length !== 0)
     {
      const result = lead_status.filter((val)=>val.id === parseInt(id_val))
      if(result.length !== 0)
        {
            return result[0].status_name
        }
        else
        {
            return ''
        } 
     }
  }

  const [update_status_id,setUpdate_status_id] = useState('')
      const [update_status_modal,setUpdate_status_modal] = useState(false)
      const [est_closure_date,setEst_closure_date] = useState()
      const [toast_show,setToast_show] = useState(false)
                 const [api_del_msg,setApi_del_msg] = useState('')
                 const [color,setColor] = useState('')
      
      const open_update_modal = (status_id,est_date) =>
      {
        setUpdate_status_id(status_id)
        setEst_closure_date(est_date)
         setUpdate_status_modal(true)
      }

  //State
  //API integration
  const state_arr = StateList
   const get_state = (state_id,country_id) =>
      {
            if(state_arr.length !== 0)
              {
              const state_arr_filter = state_arr.find((val)=>val.country_id === country_id.toString())
        if(state_arr_filter)
        {
         const state_id_arr = state_arr_filter.state_list.map((val)=>val.value === state_id.toString())
         if(state_id_arr)
         {
          return state_id_arr.name
         }
        }
        else
        {
          return ''
        }   
        }
        else
        {
          return ''
        }
      }
  
      const country_arr = CountryList
      const get_country = (id) =>
      {
         if(country_arr.length !== 0)
              {
                const result = country_arr.find((val)=>val.value === id.toString())
                if(result)
                {
                  return result.name
                }
              }
      }

  //Time line update
  const edit_timeline_fun = (statusId) =>
  {
    setUpdate_status_id(parseInt(statusId))
    setUpdate_status_modal(true)
  }

  return (
    <>
    {
      loading ?
      <>
      {/* Top Bar */}
      <div className={styles.top_bar_main_div}>
        {/* User Info */}
        <div className='d-flex gap-3 align-items-center'>
          <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

          <div className='d-flex gap-3 align-items-center'>
            
             <div className={styles.dummy_name_div}>
             {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? 
             GetFirstLetters(lead_data.full_name) 
             : '-'}
              
            </div>
            <div>
                <p className={styles.top_bar_lead_name}>
                <span> 
                  {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? lead_data.full_name : '-'}
                  </span> - {lead_data.company_name !== 'undefined' && lead_data.company_name !== null ? lead_data.company_name : '-'}
                </p>

            </div>
          </div>
        </div>

        {/* Edit Action button */}
        <div className='d-flex gap-2'>
            {/* Edit */}
           <button className={styles.top_bar_edit_btn}
                   onClick={()=>edit_fun()}>
            Edit Lead
           </button>

           {/* Action */}
           {
            lead_data.lead_status_id !== 6 &&
            <Dropdown align="end">
       <Dropdown.Toggle className={styles.list_drp}>
       Update Status
       </Dropdown.Toggle>
 
       <Dropdown.Menu className={styles.list_drp_menu}>
         {
           lead_status.length !== 0 &&
           lead_status.filter((val)=>val.id !== 1).map((val,index)=>{
             return <Dropdown.Item onClick={()=>open_update_modal(val.id,lead_data.estimated_closure_date)} key={index}>
               {val.status_name}
             </Dropdown.Item>
           })
         }
       </Dropdown.Menu>
     </Dropdown>
           }
        </div>
      </div>
      {/* End of Top Bar */}
      
      {/* Content */}
      {
        Object.keys(lead_data).length > 0 && 
      <Row className='m-0'>
        <Col lg={8} className={`${styles.content_info_col} ps-0`}>
          {/* Contact Details */}
         <div className={styles.detail_content_main_div}>
         <Row>
                <Col md={2} xs={6}>
                <p className={styles.detail_content_title}>
             Email
             </p>
             </Col>
             
             <Col md={10} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.email !== 'undefined' && lead_data.email !== null ? lead_data.email : '-'}
             </p>
             </Col>
            </Row>
           

            <Row>
            <Col md={2} xs={6}>
             <p className={styles.detail_content_title}>
             Phone No.
             </p>
             </Col>
             
             <Col md={10} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.mobile_number !== 'undefined' && lead_data.mobile_number !== null ? lead_data.mobile_number : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Status
             </p>
             </Col>

             <Col md={10} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.lead_status_id !== 'undefined' && lead_data.lead_status_id !== null ? get_status(lead_data.lead_status_id) : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={6}>
             <p className={styles.detail_content_title}>
             Tag
             </p>
             </Col>
             
             <Col md={10} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.lead_tag !== 'undefined' && lead_data.lead_tag !== null ? CapitalizeFirstLetter(lead_data.lead_tag) : '-'}
             </p>
             
             </Col>
            </Row>
          
        </div>

        {/* Lead Information */}
        <div className={`${styles.detail_content_main_div} pt-4`}>
            <p className={styles.detail_content_main_title}>
            Lead Information
            </p>
            <Row>
              {/* First Col */}
                <Col md={6}>
            

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Company
             </p>
             </Col>
              
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.company_name !== 'undefined' && lead_data.company_name !== null ? lead_data.company_name : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Mobile No.
             </p>
             </Col>

             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.mobile_number !== 'undefined' && lead_data.mobile_number !== null ? lead_data.mobile_number : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Source
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.source_name !== 'undefined' && lead_data.source_name !== null ? lead_data.source_name : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Industry
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.industry_name !== 'undefined' && lead_data.industry_name !== null ? lead_data.industry_name : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
            One-time Revenue
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
            {lead_data.estimated_revenue ? 
              `₹${lead_data.estimated_revenue}` 
              : '-'}
             </p>
             </Col>
            </Row>

             <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
            Monthly Revenue
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
            {lead_data.estimated_revenue_monthly ? 
              `₹${lead_data.estimated_revenue_monthly}` 
              : '-'}
             </p>
             </Col>
            </Row>

             <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
           Annual Revenue
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
            {lead_data.estimated_revenue_annually ? 
              `₹${lead_data.estimated_revenue_annually}` 
              : '-'}
             </p>
             </Col>
            </Row>

            
                </Col>
           
           {/* Second Col */}
            <Col md={6}>
            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Website
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.website_url ? lead_data.website_url : '-'}
             </p>
             </Col>
            </Row>
            <Row>
                <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Name
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? lead_data.full_name : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Email
             </p>
             </Col>
              
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.email !== 'undefined' && lead_data.email !== null ? lead_data.email : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Status
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.status_name !== 'undefined' && lead_data.status_name !== null ? lead_data.status_name : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Tag
             </p>
             </Col>

             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.lead_tag !== 'undefined' && lead_data.lead_tag !== null ? get_lead_tag(lead_data.lead_tag) : '-'}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Created By
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={`${styles.detail_content_info} mb-1`}>
             {
               lead_data.lead_added_by_name ? lead_data.lead_added_by_name : '-'
             }
             </p>
             <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
             {
             lead_data.created ? 
             format(new Date(lead_data.created),'EEE, dd LLL yyyy hh:mm 	aa') 
             : '-'
             }
             </p>
             </Col>
            </Row>

            {/* <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Modified By
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={`${styles.detail_content_info} mb-1`}>
             {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? lead_data.full_name : '-'}
             </p>
             <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
             {
             lead_data.modified ? 
             format(new Date(lead_data.modified),'EEE, dd LLL yyyy hh:mm 	aa') 
             : '-'
             }
             </p>
             </Col>
            </Row> */}

            </Col>
            </Row>
          
        </div>

        {/* Address Information*/}
        <div className={`${styles.detail_content_main_div} pt-4`}>
        <p className={styles.detail_content_main_title}>
        Address Information
            </p>
                <div>
            <Row>
                <Col md={2} xs={2}>
             <p className={styles.detail_content_title}>
             Street
             </p>
             </Col>
             
             <Col md={10} xs={10} className={styles.detail_addr_col_right}>
             <p className={styles.detail_content_info}>
             {lead_data.street !== 'undefined' && lead_data.street !== null ? lead_data.street : '-'},
             {((lead_data.state) && (lead_data.country)) ? get_state(lead_data.state,lead_data.country) : '-'},
             {lead_data.country ? get_country(lead_data.country) : '-'},
             {lead_data.city !== 'undefined' && lead_data.city !== null ? lead_data.city : ''},
             {lead_data.zipcode !== 'undefined' && lead_data.zipcode !== null ? lead_data.zipcode : '-'}

             </p>
             </Col>
            </Row>

                </div>

          
        </div>

         {/* Description Information*/}
         <div className={`${styles.detail_content_main_div} pt-4`}>
        <p className={styles.detail_content_main_title}>
        Description Information
            </p>
                <div>
            <Row>
                <Col md={2} xs={2}>
             <p className={styles.detail_content_title}>
             Note
             </p>
             </Col>
             
             <Col md={10} xs={10} className={styles.detail_addr_col_right}>
             <p className={styles.detail_content_info}>
             {lead_data.notes !== 'undefined' && lead_data.notes !== null ? lead_data.notes : '-'}
             </p>
             </Col>
            </Row>

                </div>

          
        </div>
        </Col>

        <Col lg={4} className='pe-0'>
        {/* Meeting */}

        {
            meeting_data.length !== 0 &&
        <div className={styles.detail_timeline_meeting_main_div}>
        <p className={styles.detail_content_main_title}>
        Meeting
          </p>
          
            <div className='mt-3'>
              {
                meeting_data.map((val,index) => {
                  return <div className={styles.meeting_data_main_div} key={index}>
                  <div className={styles.meeting_dot_div}
                       style={{backgroundColor: '#1992BC'}}></div>
                  
                  <div>
                      <p className={styles.meeting_time}>
                      {
                        val.meeting_time !== 'undefined' && val.meeting_time !== null ?
                        val.meeting_time : ''
                      } - {
                        val.meeting_date ?
                        format(new Date(val.meeting_date),'dd-MM-yyyy') : '-'
                      }
                      </p>
      
                      <p className={styles.meeting_title}>
                      {
                        val.meeting_title !== 'undefined' && val.meeting_title !== null ?
                        val.meeting_title : '-'
                      }
                      </p>
                  </div>
                 </div>
                })
              }
          </div>
         
          
        </div> 
        }
        
        {/* Timeline */}
        <div className={styles.detail_timeline_meeting_main_div}>
          <p className={styles.detail_content_main_title}>
          Timeline
          </p>

          {/* TimeLine */}
          {
            timeline_data.length !== 0 &&
            timeline_data.map((val,index) => {
                return <div className={styles.detail_timeline_data_div} key={index}>
                  <div className={styles.timeline_dot_main_div}>
                    <div className={styles.timeline_dots_div}></div>
                    {
                       index !== timeline_data.length - 1 &&
                       <div className={styles.timeline_dot_divider}></div>
                    }
                  </div>
      
                  {/* Data */}
                  <div>
                    <div className='d-flex gap-2 align-items-center'>
                      <p className={styles.timeline_title}>
                      {val.status !== 'undefined' && val.status !== null ? get_status(val.status) : ''}
                      </p>
                      {
                    val.date &&
                    <>
                    {
                      (isToday(val.date) || isTomorrow(val.date)) &&
                       <div className={styles.action_view_edit_del_div}
                                                      onClick={()=>edit_timeline_fun(val.status)}>
                                                   <FaRegEdit/>
                                                   <div className={styles.action_text_div}>
                                                    Edit
                                                   </div>
                                                </div>
                    }
                    </>
                   
                  }
                      
                      </div>
                      <p className={styles.timeline_by}>
                      by {val.updated_by_name !== 'undefined' && val.updated_by_name !== null ? 
                      val.updated_by_name : '-'}  {val.date ? 
                          format(new Date(val.date),'MMM dd, yyyy') :
                           '-'}
                      </p>
                      <p className={styles.timeline_info_title}
                         style={{marginBottom: index !== timeline_data.length - 1 ? '20px' : '0px'}}>
                        {val.note !== 'undefined' && val.note !== null ? 
                          val.note : '-'}
                      </p>
                    
                  </div>
                  
                  
                </div>
            })
          }
          {/* End of TimeLine */}

        </div>

        </Col>
      </Row>
      }
      {/* End of Content */}

       {/* Modal */}
       {
        update_status_modal &&

            <MainUpdateStatusModal
             show={update_status_modal}
             onHide={()=>setUpdate_status_modal(false)}
             status_id={update_status_id}
             lead_id={lead_id}
             est_closure_date={est_closure_date}
             setStatus_update_check={setStatus_update_check}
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

      </>
      :
      <Loader/>
    }
    </>
  )
}
export default LeadDetails
