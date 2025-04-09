import React, { useEffect, useState } from 'react'

//Css
import styles from '../styles/CRM/ClientDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';
import { HiOutlineDotsHorizontal } from "react-icons/hi";

//Image
import user_img_dummy from '../../assets/dummy_user_img.jpeg'
import { Col, Form, FormSelect, Row, Table } from 'react-bootstrap';
import AddMeeting from './TimeLineMeeting/AddMeeting';
import Onboarding from './Onboarding';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import { AddLeadTag } from '../../CommonData/AddLeadTag';
import { useSelector } from 'react-redux';
import { GetClientDetailAPI } from './GetClientDetailAPI';
//Loader image
import loader from '../../assets/loader.gif'
import { AddStatusCRM } from '../../CommonData/AddStatusCRM';
import { format } from 'date-fns';
import { AddCRMDesignation } from '../../CommonData/AddCRMDesignation';
import { AddPayScale } from '../../CommonData/AddPayScale';
import useGetServices from '../../CustomHooks/useGetServices';

function ClientDetails() {
    const navigate = useNavigate()
    const location = useLocation()
    const [clientId,setClientId] = useState()

    useEffect(()=>{
      if(location.state !== null)
      {
        const {client_id} = location.state;
        if(client_id !== '')
        {
          setClientId(client_id)
          get_client_details(client_id)
        }
      }
      else
      {
        navigate('/view-clients')
      }
    },[location])
   
    //Token
    const auth_token = useSelector((state) => state.crm_authData.token)
    const [loading,setLoading] = useState(false)
    const [clientData,setClientData] = useState({})
    const get_client_details = async (id) =>
    {
        const res_data = await GetClientDetailAPI(id,auth_token)
        console.log('res_data:',res_data)
        if(res_data.status === '1')
        {
          setLoading(true)
          setClientData(res_data.data)
        }
        else
        {
          setClientData({})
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
                name: 'Vikash Kumar',
                meeting_name: "Meeting with Design Team",
                desg: "Lead",
                date_by: " 12 November 2025, by Vikash Kumar"
            },
            {
                id: 2,
                name: 'Vikash Kumar',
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
    navigate('/edit-client')
   }


   //Teams
   const team_dummy_data = [
    {
        id: 1,
        name: "Preeti Savant",
        desgn: "Node Js",
        date: "10 March 2025"
    },
    {
        id: 2,
        name: "Amit",
        desgn: "Marketing",
        date: "10 March 2025"
    }
   ]

   //To display text on hover
   const [hover_display,setHover_display] = useState({id: null, text: false})

   //Remove the data
   const remove_fun = (id) =>
   {
     //API
   }
   
   //Add Member
   const [add_member,setAdd_member] = useState(false)

   //Add Note
   const [add_note,setAdd_note] = useState(false)

    // Remark
    const [remark_data,setRemark_data] = useState([])

    //Get only first two name
    const get_two_names = (val) =>
    {
      const uniqueNames = [...new Set(val.split(',').map(name => name.trim()))];
      const result = uniqueNames.slice(0, 2).join(' , ') + ' ...';
      return result
    }
   
    // Onoarding
    const [onboarding,setOnboarding] = useState(false)
   
    //Lead Tag
    const lead_tag = AddLeadTag

    //Handle Change to add member
    const [add_member_val,setAdd_member_val] = useState('')
    const handleChange = (e) =>
    {
       setAdd_member_val(e.target.value)
    }

    //Status
    const status_arr = AddStatusCRM

    //Designation
    const desgn_arr = AddCRMDesignation

    const get_designation = (id) =>
    {
      if(desgn_arr.length !== 0)
      {
        const result = desgn_arr.filter((val) => val.value === parseInt(id))
        return result[0].name
      }
    }

    //Services
    const service_arr = useGetServices()

    const get_service = (id_val) =>
    {
      if(service_arr.length !== 0)
      {
        const result = service_arr.filter((val) => val.id === parseInt(id_val))
        return result[0].service_name
      }
    }

    //Pay cycle
    const pay_arr = AddPayScale

    const get_pay_cycle = (id_val) =>
    {
      if(pay_arr.length !== 0)
      {
        const result = pay_arr.filter((val) => val.value === id_val)
        return result[0].name
      }
    }

     //Get total
   const get_total_fun = () =>
    {
     const total =  clientData.services.reduce((sum, amt) => amt.cost !== '' ? sum + parseFloat(amt.cost) : sum, 0).toFixed(2);
     return total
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

        <div className='d-flex gap-2 align-items-center'>
          <div className={styles.dummy_name_div}>
          {
            clientData.company_name !== 'undefined' && clientData.company_name !== null ?
          GetFirstLetters(clientData.company_name) :''
          }
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>
                {
                  clientData.company_name !== 'undefined' && clientData.company_name !== null ?
                  clientData.company_name : ''
                }
              </span>
              </p>
          </div>
        </div>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
        {/* OnBoarding */}
        <button className={`${styles.onboarding_btn} tbl_add_btn`} onClick={()=>setOnboarding(true)}>
          Onboarding
        </button>
          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>edit_fun()}>
          Edit
         </button>

         {/* Dots */}
         {/* <button className={styles.top_bar_edit_btn}>
          <HiOutlineDotsHorizontal/>
         </button> */}
      </div>
    </div>
    {/* End of Top Bar */}

    {/* Content */}
    <Row className='m-0'>
      <Col lg={8} className={`${styles.content_info_col} ps-0 pe-0`}>
        {/* Contact Details */}
       <div className={styles.detail_content_main_div}>
          <Row>
              <Col md={5}>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Email
           </p>
           </Col>
            
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              clientData.email !== 'undefined' && clientData.email !== null ?
              clientData.email : ''
            }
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
           {
              clientData.phone_no !== 'undefined' && clientData.phone_no !== null ?
              clientData.phone_no : ''
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Status
           </p>
           </Col>

           <Col md={7} xs={6}>
           <Form.Select name='pitched' className={styles.detials_drp}>
             <option value='' disabled>Select</option>
             {
              status_arr.length !== 0 &&
              status_arr.map((val,index)=>{
                return  <option value={val.value} key={index}>{val.name}</option>
              })
             }
             </Form.Select>
           </Col>
          </Row>

              </Col>

          <Col md={7}></Col>
          </Row>
        
      </div>

      {/* Client Information */}
      <div className={styles.detail_content_main_div}>
          <p className={styles.detail_content_main_title}>
          Client Information
          </p>
          <Row>
              <Col md={6}>
          <Row>
              <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Company
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              clientData.company_name !== 'undefined' && clientData.company_name !== null ?
              clientData.company_name : ''
            }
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
           {
              clientData.industry_type !== 'undefined' && clientData.industry_type !== null ?
              clientData.industry_type : ''
            }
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
           {
              clientData.website_url !== 'undefined' && clientData.website_url !== null ?
              clientData.website_url : ''
            }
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
           {
              clientData.email !== 'undefined' && clientData.email !== null ?
              clientData.email : ''
            }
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
           {
              clientData.phone_no !== 'undefined' && clientData.phone_no !== null ?
              clientData.phone_no : ''
            }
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
           {
              clientData.mobile_no !== 'undefined' && clientData.mobile_no !== null ?
              clientData.mobile_no : ''
            }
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
           {
              clientData.no_of_employees !== 'undefined' && clientData.no_of_employees !== null ?
              clientData.no_of_employees : ''
            }
           </p>
           </Col>
          </Row>

              </Col>

          <Col md={6}>
          <Row>
              <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Annual Revenue
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              clientData.annual_revenue !== 'undefined' && clientData.annual_revenue !== null ?
              `₹${clientData.annual_revenue}` : ''
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           GST No.
           </p>
           </Col>
            
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              clientData.gst_no !== 'undefined' && clientData.gst_no !== null ?
              clientData.gst_no : ''
            }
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
           {
              clientData.source!== 'undefined' && clientData.source !== null ?
              clientData.source : ''
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Referred By
           </p>
           </Col>

           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              clientData.referred_by!== 'undefined' && clientData.referred_by !== null ?
              clientData.referred_by : ''
            }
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
              clientData.company_name!== 'undefined' && clientData.company_name !== null ?
              clientData.company_name : ''
            }
           </p>
           <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
           {
              clientData.created_date!== 'undefined' && clientData.created_date !== null ?
              format(new Date(clientData.created_date),'EEE, dd LLL yyyy hh:mm 	aa')  : ''
            }
           </p>
           </Col>
          </Row>


          </Col>
          </Row>
        
      </div>

      {/* Address Information*/}
      <div className={styles.detail_content_main_div}>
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
           
           <Col md={10} xs={10} className={styles.details_addr_col_right}>
           <p className={styles.detail_content_info}>
           {
              clientData.street!== 'undefined' && clientData.street !== null ?
              clientData.street : ''
            }
           </p>
           </Col>
          </Row>
             
          <Row>
          <Col md={2} xs={2}>
           <p className={styles.detail_content_title}>
           City
           </p>
           </Col>
           
           <Col md={10} xs={10} className={styles.details_addr_col_right}>
           <p className={styles.detail_content_info}>
           {
              clientData.city !== 'undefined' && clientData.city !== null ?
              clientData.city : ''
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={2} xs={2}>
           <p className={styles.detail_content_title}>
           State
           </p>
           </Col>

           <Col md={10} xs={10} className={styles.details_addr_col_right}>
           <p className={styles.detail_content_info}>
           {
              clientData.state !== 'undefined' && clientData.state !== null ?
              'Goa' : ''
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={2} xs={2}>
           <p className={styles.detail_content_title}>
           Zip Code
           </p>
           </Col>
            
           <Col md={10} xs={10} className={styles.details_addr_col_right}>
           <p className={styles.detail_content_info}>
           {
              clientData.pincode !== 'undefined' && clientData.pincode !== null ?
              clientData.pincode : ''
            }
           </p>
           </Col>
          </Row>

          
              </div>

        
      </div>

       {/* Coordination Point */}
       {
        clientData.contacts.length !== 0 &&
       <div className={styles.detail_content_main_div}>
        <p className={styles.detail_content_main_title}>
         Coordination Point
        </p>
          
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Name</th>
          <th>Designation</th>
          <th>Email</th>
          <th>Phone No.</th>
          <th>Date of Birth</th>
        </tr>
      </thead>
      <tbody>
        {
            clientData.contacts.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}.</td>
                <td>
                {
              val.full_name !== 'undefined' && val.full_name !== null ?
              val.full_name : ''
            }
                </td>
                <td>
                {
              val.designation !== 'undefined' && val.designation !== null ?
              get_designation(val.designation) : ''
            }
                </td>
                <td>
                {
              val.email !== 'undefined' && val.email !== null ?
              val.email : ''
            }
                </td>
                <td>
                {
              val.phone !== 'undefined' && val.phone !== null ?
              val.phone : ''
            }
                </td>
                <td>
                {
              val.dob !== 'undefined' && val.dob !== null ?
              format(new Date(val.dob),'dd MMM, yyyy') : ''
            }</td>
              </tr>
            })
        }
       
      </tbody>
    </Table>
        
      </div>
       }
       {/* End of Coordination Point */}

        {/* Service Information */}
        {
        clientData.services.length !== 0 &&
       <div className={styles.detail_content_main_div}>
        <p className={styles.detail_content_main_title}>
         Service Information 
        </p>
          
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Service</th>
          <th>Pay Circle </th>
          <th>Starting Date</th>
          <th>Timelines</th>
          {/* <th>Assigned</th> */}
          <th>Cost</th>
        </tr>
      </thead>
      <tbody>
        {
            clientData.services.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}.</td>
                <td>
                {
              val.service_name !== 'undefined' && val.service_name !== null ?
              get_service(val.service_name) : ''
            }
                </td>
                <td>
                {
              val.pay_cycle !== 'undefined' && val.pay_cycle !== null ?
              get_pay_cycle(val.pay_cycle) : ''
            }
                </td>
                <td>
                {
              val.starting_date !== 'undefined' && val.starting_date !== null ?
              format(new Date(val.starting_date),'dd MMM, yyyy') : ''
            }
                </td>
                <td>
                {
              val.timelines !== 'undefined' && val.timelines !== null ?
              val.timelines : ''
            }
                </td>
                {/* <td>{get_two_names(val.assigned)}</td> */}
                <td>
                {
              val.cost !== 'undefined' && val.cost !== null ?
              `₹${val.cost}` : ''
            }</td>
              </tr>
            })
        }
       
      </tbody>
    </Table>
        
        {/* Divider */}
        <div className={styles.divider}></div>

        <p className={styles.detail_service_total}>
        Total Business Worth : ₹{get_total_fun()}
        </p>
      </div>
       }
       {/* End of Coordination Point */}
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
                          return <div className='d-flex gap-3 align-items-center mb-2' key={info_index}>
                            <div className={styles.timeline_info_img_div}>
                                {
                                  GetFirstLetters(info_val.name)
                                
                                }
                            </div>
          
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

      {/* Team */}
      {
        team_dummy_data.length !== 0 &&
      <div className={styles.detail_timeline_meeting_main_div}>
      <p className={styles.detail_content_main_title}>
      Team
        </p>

        <div className='mt-3'>
            {
                team_dummy_data.map((val,index)=>{
                    return <div className={styles.team_data_main_div} key={index}
                            onMouseEnter={()=>setHover_display({id: index,text: true})}
                            onMouseLeave={()=>setHover_display({id: null,text: false})}>
                     <div>
                         <p className={styles.team_title}>
                         {
                            val.name !=='undefined' && val.name !== null ? val.name : ''
                         }
                         </p>
                         <p className={styles.team_subtitle}>
                         {
                            val.desgn !=='undefined' && val.desgn !== null ? val.desgn : ''
                         }
                         </p>
           
                     </div>
           
                     <div>

                        {
                            hover_display.id === index && hover_display.text ?
                            <p className={styles.team_remove}
                               onClick={()=>remove_fun(index)}>
                            Remove
                           </p>
                           :
                           <p className={styles.team_date}>
                            {
                                val.date !=='undefined' && val.date !== null ? val.date : ''
                            }
                            </p>
                        }

                   </div>
                    </div>
                })
            }


        </div>

        {/* Add New Member */}
        <div className='d-flex justify-content-end mt-4'>
        <button className={styles.timeline_add_note}
                onClick={() => setAdd_member(!add_member)}>
          + Add New Member
        </button>
        </div>
       
       {/* Add Member */}
       {
        add_member &&
        <Form.Group className={styles.add_form_grp}>
            <Form.Select name='add_member_val'
                         value={add_member_val}
                        style={{ color: add_member_val === "" ? "#CBCBCB" : "#000000" }}
                        onChange={(e)=>handleChange(e)}
                         className={styles.add_form_input}>
                        <option value='' disabled>Select</option>
                       <option value='Vikash'>Vikash</option>
            </Form.Select>
          </Form.Group>
       }
      </div>
      }
     
     {/* Remarks */}
    <div className={styles.detail_timeline_meeting_main_div}>
      <p className={styles.detail_content_main_title}>
      Remark
        </p>

        <div className='mt-3'>
            {
                remark_data.length === 0 ?
                <div className={styles.no_data_found_main_div}>
                  No remark Found
                </div>
                : ''
            }


        </div>
      </div>

      </Col>
    </Row>

    {/* End of Content */}

      {/* Modal */}
      <AddMeeting
      show={addMeeting_modal}
      onHide={() => setAddMeeting_modal(false)}
      />

      <Onboarding
      show={onboarding}
      onHide={()=>setOnboarding(false)}
      />
      {/* End of Modal */}
      </>
      :
      <div className='loader_div'>
      <img src={loader} alt='loader' className='loader'/>
      </div>
    }
  </>
  )
}

export default ClientDetails
