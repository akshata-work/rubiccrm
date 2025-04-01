import React, { useEffect, useState } from 'react'

//Css
import styles from '../styles/Leads/LeadDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';

//Image
import user_img_dummy from '../../assets/dummy_user_img.jpeg'
import { Col, Form, FormSelect, Row } from 'react-bootstrap';
import AddMeeting from './TimeLineMeeting/AddMeeting';
import { useSelector } from 'react-redux';
import { AddLeadStatus } from '../../CommonData/AddLeadStatus';
import { AddLeadTag } from '../../CommonData/AddLeadTag';
import useGetSources from '../../CustomHooks/useGetSources';
import useGetIndustries from '../../CustomHooks/useGetIndustries';

import {format} from 'date-fns'
import { GetLeadsAPIData } from './GetLeadsAPIData';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';

function LeadDetails() {
   const navigate = useNavigate()

   const location = useLocation()
   const [lead_data,setLead_data] = useState({})
   useEffect(()=>{
    if(location.state !== null)
    {
      const {lead_id} = location.state;
      if(lead_id !== '')
      {
        get_lead_fun(lead_id)
      }
    }
    else
    {
      navigate('/view-leads')
    }
   },[location])
  
   //Token
   const auth_token = useSelector((state) => state.crm_authData.user_token)
   const get_lead_fun = async (id) =>
   {
     const res_data = await GetLeadsAPIData(id,auth_token)
     //console.log('res_data:',res_data)
     if(res_data.status === '1')
     {
        setLead_data(res_data.data)
     }
     else
     {
      setLead_data({})
      navigate('/view-leads')
     }
   }

   //Timeline arr
   const timeline_dummy_data = [
    {
        id:  1,
        name: "Lead Image Uploaded",
        date: "13-Feb-23",
        by: "by Vikash Kumar Feb 19, 2025",
        info:[
            {
                id: 1,
                meeting_name: "Meeting with Design Team",
                desg: "Lead",
                date_by: " 12 November 2025, by Vikash Kumar"
            },
            {
                id: 2,
                meeting_name: "Meeting with Design Teams",
                desg: "Leads",
                date_by: " 12 November 2025, by Vikash Kumar"
            }
        ]
    },
    {
        id:  2,
        name: "Lead Image Uploaded",
        date: "14-Feb-23",
        by: "by Vikash Kumar Feb 19, 2025",
        info:[]
    }
   ]


   //Add Meeting
   const [addMeeting_modal,setAddMeeting_modal] = useState(false)

   //Edit Page
   const edit_fun = () =>
   {
    navigate('/edit-lead',{
      state:{
        edit_id: lead_data.id
      }
    })
   }

   //Add Note
      const [add_note,setAdd_note] = useState(false)

  //Lead Status
  const lead_status = AddLeadStatus

  //Lead Tag
  const lead_tag = AddLeadTag

  //Lead Source
  const lead_src_arr = useGetSources()
  const get_lead_source = (id_val) =>
  {
    if(lead_src_arr.length !== 0)
    {
      const result = lead_src_arr.filter((val)=>val.id === id_val)
      return result[0].source_name
    }
  }

  //Lead Industry
  const lead_industry = useGetIndustries()
  const get_lead_industry = (id_val) =>
  {
    if(lead_industry.length !== 0)
      {
        const result = lead_industry.filter((val)=>val.id === id_val)
        return result[0].industry_name
      }
  }
  
  //Get Lead Status
  const get_lead_status = (id_val) =>
  {
    if(lead_status.length !== 0)
      {
        const result = lead_status.filter((val)=>val.id === id_val)
        return result[0].name
      }
  }

  //Get Lead Tag
  const get_lead_tag = (id_val) =>
  {
    if(lead_tag.length !== 0)
      {
        const result = lead_tag.filter((val)=>val.value === id_val)
        return result[0].name
      }
  }
  return (
    <>
      {/* Top Bar */}
      <div className={styles.top_bar_main_div}>
        {/* User Info */}
        <div className='d-flex gap-3 align-items-center'>
          <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

          <div className='d-flex gap-2 align-items-center'>
            
             <div className={styles.dummy_name_div}>
             {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? 
             GetFirstLetters(lead_data.full_name) 
             : ''}
              
            </div>
            <div>
                <p className={styles.top_bar_lead_name}>
                <span> 
                  {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? lead_data.full_name : ''}
                  </span> - {lead_data.company_name !== 'undefined' && lead_data.company_name !== null ? lead_data.company_name : ''}
                </p>

                <p className={styles.top_bar_lead_date}>
                Enrolled Date
                </p>
            </div>
          </div>
        </div>

        {/* Edit Action button */}
        <div className='d-flex gap-2'>
            {/* Edit */}
           <button className={styles.top_bar_edit_btn}
                   onClick={()=>edit_fun()}>
            Edit
           </button>

           {/* Action */}
           <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
            </FormSelect>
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
                <Col md={5}>
            <Row>
                <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Owner
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             
             </p>
             </Col>
            </Row>

                </Col>

            <Col md={7}>
            <p className={styles.details_last_update}>
            Last Update : 
            </p>
            </Col>
            </Row>
           
            <Row>
            <Col md={2} xs={6}>
             <p className={styles.detail_content_title}>
             Email
             </p>
             </Col>
              
             <Col md={10} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.email !== 'undefined' && lead_data.email !== null ? lead_data.email : ''}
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
             {lead_data.mobile_number !== 'undefined' && lead_data.mobile_number !== null ? lead_data.mobile_number : ''}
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
             <Form.Select name='lead_status' 
                          className={styles.lead_detials_drp}
                          value={
                            lead_data.lead_status_id !== 'undefined' && lead_data.lead_status_id !== null ? lead_data.lead_status_id : ''
                          }>
             <option value='' disabled>Select</option>
             {
              lead_status.length !== 0 &&
              lead_status.map((val,index)=>{
                return <option value={val.value} key={index}>{val.name}</option>
              })
              
             }
             </Form.Select>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={6}>
             <p className={styles.detail_content_title}>
             Tag
             </p>
             </Col>
             
             <Col md={10} xs={6}>
             <Form.Select name='lead_tag' 
                          className={styles.lead_detials_drp}
                          value={
                            lead_data.lead_tag !== 'undefined' && lead_data.lead_tag !== null ? lead_data.lead_tag : ''
                          }>
             <option value='' disabled>Select</option>
             {
              lead_tag.length !== 0 &&
              lead_tag.map((val,index)=>{
                return <option value={val.value} key={index}>{val.name}</option>
              })
             }
             </Form.Select>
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
             Lead Owner
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Company
             </p>
             </Col>
              
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.company_name !== 'undefined' && lead_data.company_name !== null ? lead_data.company_name : ''}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Phone No.
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             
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
             {lead_data.mobile_number !== 'undefined' && lead_data.mobile_number !== null ? lead_data.mobile_number : ''}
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
             {lead_data.source_id !== 'undefined' && lead_data.source_id !== null ? get_lead_source(lead_data.source_id) : ''}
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
             {lead_data.industry_id !== 'undefined' && lead_data.industry_id !== null ? get_lead_industry(lead_data.industry_id) : ''}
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
            
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Website
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.website_url !== 'undefined' && lead_data.website_url !== null ? lead_data.website_url : ''}
             </p>
             </Col>
            </Row>
                </Col>
           
           {/* Second Col */}
            <Col md={6}>
            <Row>
                <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Lead Name
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             {lead_data.full_name !== 'undefined' && lead_data.full_name !== null ? lead_data.full_name : ''}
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
             {lead_data.email !== 'undefined' && lead_data.email !== null ? lead_data.email : ''}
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
             {lead_data.lead_status_id !== 'undefined' && lead_data.lead_status_id !== null ? get_lead_status(lead_data.lead_status_id) : ''}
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
             {lead_data.lead_tag !== 'undefined' && lead_data.lead_tag !== null ? get_lead_tag(lead_data.lead_tag) : ''}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             No. of Employees
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={styles.detail_content_info}>
             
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
             
             </p>
             <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
             {
             lead_data.created !== 'undefined' && lead_data.created !== null ? 
             format(new Date(lead_data.created),'EEE, dd LLL yyyy hh:mm 	aa') 
             : ''
             }
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={5} xs={6}>
             <p className={styles.detail_content_title}>
             Modified By
             </p>
             </Col>
             
             <Col md={7} xs={6}>
             <p className={`${styles.detail_content_info} mb-1`}>
             
             </p>
             <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
             {
             lead_data.modified !== 'undefined' && lead_data.modified !== null ? 
             format(new Date(lead_data.modified),'EEE, dd LLL yyyy hh:mm 	aa') 
             : ''
             }
             </p>
             </Col>
            </Row>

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
             {lead_data.street !== 'undefined' && lead_data.street !== null ? lead_data.street : ''}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={2}>
             <p className={styles.detail_content_title}>
             Zip Code
             </p>
             </Col>
              
             <Col md={10} xs={10} className={styles.detail_addr_col_right}>
             <p className={styles.detail_content_info}>
             {lead_data.zipcode !== 'undefined' && lead_data.zipcode !== null ? lead_data.zipcode : ''}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={2}>
             <p className={styles.detail_content_title}>
             City
             </p>
             </Col>
             
             <Col md={10} xs={10} className={styles.detail_addr_col_right}>
             <p className={styles.detail_content_info}>
             {lead_data.city !== 'undefined' && lead_data.city !== null ? 'Panjim' : ''}
             </p>
             </Col>
            </Row>

            <Row>
            <Col md={2} xs={2}>
             <p className={styles.detail_content_title}>
             State
             </p>
             </Col>

             <Col md={10} xs={10} className={styles.detail_addr_col_right}>
             <p className={styles.detail_content_info}>
             {lead_data.city !== 'undefined' && lead_data.city !== null ? 'Goa' : ''}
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
             {lead_data.notes !== 'undefined' && lead_data.notes !== null ? lead_data.notes : ''}
             </p>
             </Col>
            </Row>

                </div>

          
        </div>
        </Col>

        <Col lg={4} className='pe-0'>
        {/* Meeting */}
        <div className={styles.detail_timeline_meeting_main_div}>
        <p className={styles.detail_content_main_title}>
        Meeting
          </p>

          <div className='mt-3'>
            {/* Div 1 */}
           <div className={styles.meeting_data_main_div}>
            <div className={styles.meeting_dot_div}
                 style={{backgroundColor: '#FF2D55'}}></div>
            
            <div>
                <p className={styles.meeting_time}>
                06:30 AM - 11:30 AM
                </p>

                <p className={styles.meeting_title}>
                Meeting with Design Team
                </p>
            </div>
           </div>

           {/* Div 2 */}
           <div className={styles.meeting_data_main_div}>
            <div className={styles.meeting_dot_div}
                 style={{backgroundColor: '#00E096'}}></div>
            
            <div>
                <p className={styles.meeting_time}>
                01:30 PM - 03:00 PM
                </p>

                <p className={styles.meeting_title}>
                Design Review - The Circle Dashboard
                </p>
            </div>
           </div>

            {/* Div 3 */}
            <div className={styles.meeting_data_main_div}>
            <div className={styles.meeting_dot_div}
                 style={{backgroundColor: '#0095FF'}}></div>
            
            <div>
                <p className={styles.meeting_time}>
                03:00 PM - 05:30 AM
                </p>

                <p className={styles.meeting_title}>
                Setup Github Repository
                </p>
            </div>
           </div>

          </div>

          {/* Add Note */}
          <div className='d-flex justify-content-end mt-4'>
          <button className={styles.timeline_add_note}
                  onClick={()=> setAddMeeting_modal(true)}>
            + New Meeting
          </button>
          </div>
        </div>
        
        {/* Timeline */}
        <div className={styles.detail_timeline_meeting_main_div}>
          <p className={styles.detail_content_main_title}>
          Timeline
          </p>

          {/* TimeLine */}
          {
            timeline_dummy_data.length !== 0 &&
            timeline_dummy_data.map((val,index) => {
                return <div className={styles.detail_timeline_data_div} key={index}>
                  <div className={styles.timeline_dot_main_div}>
                    <div className={styles.timeline_dots_div}></div>
                    {
                       index !== timeline_dummy_data.length - 1 &&
                       <div className={styles.timeline_dot_divider}></div>
                    }
                  </div>
      
                  {/* Data */}
                  <div>
                      <p className={styles.timeline_title}>
                      {val.name !== 'undefined' && val.name !== null ? val.name : ''} <span>
                        {val.date !== 'undefined' && val.date !== null ? val.date : ''}
                        </span>
                      </p>
      
                      <p className={styles.timeline_by}>
                      {val.by !== 'undefined' && val.by !== null ? val.by : ''}
                      </p>
                      
                      {/* Timeline Detail */}
                      {
                        val.info.length !== 0 &&
                        val.info.map((info_val,info_index) => {
                            return <div className='d-flex gap-3 align-items-center mb-3' key={info_index}>
                              <div className={styles.timeline_info_img_div}></div>
            
                              <div>
                                <p className={styles.timeline_info_title}>
                                {info_val.meeting_name !== 'undefined' && 
                                info_val.meeting_name !== null ? 
                                info_val.meeting_name : ''}
                                </p>
                                <p className={styles.timeline_info_lead}>
                                {info_val.desg !== 'undefined' && 
                                info_val.desg !== null ? 
                                info_val.desg : ''} <span>.</span> {info_val.date_by !== 'undefined' && 
                                    info_val.date_by !== null ? 
                                    info_val.date_by : ''}                    
                                </p>
                              </div>
                            </div>
                        })
                      }
                  </div>
                </div>
            })
          }
          {/* End of TimeLine */}

          {/* Add Note */}
        <button className={styles.timeline_add_note}
                onClick={()=> setAdd_note(!add_note)}>
          Add Note
        </button>

        {/* Add Note */}
       {
        add_note &&
        <Form.Group className={styles.add_form_grp}>
            <Form.Control name='add_note'
                          placeholder='Enter Note'
                         className={styles.add_form_input}/>
          </Form.Group>
       }

        </div>

        </Col>
      </Row>
      }
      {/* End of Content */}

        {/* Modal */}
        <AddMeeting
        show={addMeeting_modal}
        onHide={() => setAddMeeting_modal(false)}
        />
        {/* End of Modal */}

        {console.log('lead_data:',lead_data)}
    </>
  )
}

export default LeadDetails
