import React, { useState } from 'react'

//Css
import styles from '../styles/CRM/ClientDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { HiOutlineDotsHorizontal } from "react-icons/hi";

//Image
import user_img_dummy from '../../assets/dummy_user_img.jpeg'
import { Col, Form, FormSelect, Row, Table } from 'react-bootstrap';
import AddMeeting from './TimeLineMeeting/AddMeeting';
import Onboarding from './Onboarding';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import { AddLeadTag } from '../../CommonData/AddLeadTag';

function ClientDetails() {
    const navigate = useNavigate()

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

   //Coordination Point
   const coord_dummy_data = [
    {
        id: 1,
        name: "Vivek Singh",
        designation: "Senior Manager ",
        email: "email@gmail.com",
        phone: "+91 9950419191",
        date: "09 Apr, 2023"
    },
    {
        id: 2,
        name: "Vivek Singh",
        designation: "Senior Manager ",
        email: "email@gmail.com",
        phone: "+91 9950419191",
        date: "09 Apr, 2023"
    },
    {
        id: 3,
        name: "Vivek Singh",
        designation: "Senior Manager ",
        email: "email@gmail.com",
        phone: "+91 9950419191",
        date: "09 Apr, 2023"
    }
   ]
   //End of Coordination Point

   // Service Information
   const service_dummy_data = [
    {
        id: 1,
        service: "Hosting",
        pay_circle: "Monthly",
        starting_date: "10 Mar, 2025",
        timelines: "20 days",
        assigned: "Preeti , Vikash ,Preeti, Vikash",
        cost: "60000.50"
    },
    {
        id: 2,
        service: "Hosting",
        pay_circle: "Monthly",
        starting_date: "10 Mar, 2025",
        timelines: "20 days",
        assigned: "Preeti , Vikash ,Preeti, Vikash",
        cost: "100"
    }
   ]
   // End of Service Information
  
   //Get total
   const get_total_fun = () =>
   {
    const total = service_dummy_data.reduce((sum, amt) => amt.cost !== '' ? sum + parseFloat(amt.cost) : sum, 0).toFixed(2);
    return total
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
   return (
    <>
    {/* Top Bar */}
    <div className={styles.top_bar_main_div}>
      {/* User Info */}
      <div className='d-flex gap-3 align-items-center'>
        <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

        <div className='d-flex gap-2 align-items-center'>
          <div className={styles.dummy_name_div}>
          {GetFirstLetters('Ravi Savant')}
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>Mr Ravi Savant</span> - Agency Name
              </p>

              <p className={styles.top_bar_lead_date}>
              Enrolled Date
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
           Lead Owner
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           Vikash Kumar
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
           client@gmail.com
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
           0291 3248923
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
           <Form.Select name='pitched' className={styles.detials_drp}>
             <option value='' disabled>Select</option>
              <option value='Pitched'>Pitched</option>
             </Form.Select>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Tag
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <Form.Select name='pitched' className={styles.detials_drp}>
             <option value='' disabled>Select</option>
             {
              lead_tag.length !== 0 &&
              lead_tag.map((val,index)=>{
                return <option value={val.value} key={index}>{val.value}</option>
              })
             }
             </Form.Select>
           </Col>
          </Row>
              </Col>

          <Col md={7}></Col>
          </Row>
        
      </div>

      {/* Lead Information */}
      <div className={styles.detail_content_main_div}>
          <p className={styles.detail_content_main_title}>
          Lead Information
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
           Veara Creatives LLP Goa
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
           Service Provide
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
           https://xyz.com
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
           client@gmail.com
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
           0291 3248923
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
           94829 29389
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
           -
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
           ₹12,95,000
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
           -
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
           Cold Call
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
           Preeti Savant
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
           Vikash Kumar
           </p>
           <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
           Web, 20  Feb 2025 12:23 AM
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
           Veara Creatives LLP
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
           Goa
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
           Goa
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
           3421900
           </p>
           </Col>
          </Row>

          
              </div>

        
      </div>

       {/* Coordination Point */}
       {
        coord_dummy_data.length !== 0 &&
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
            coord_dummy_data.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}.</td>
                <td>{val.name}</td>
                <td>{val.designation}</td>
                <td>{val.email}</td>
                <td>{val.phone}</td>
                <td>{val.date}</td>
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
        coord_dummy_data.length !== 0 &&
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
          <th>Assigned</th>
          <th>Cost</th>
        </tr>
      </thead>
      <tbody>
        {
            service_dummy_data.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}.</td>
                <td>{val.service}</td>
                <td>{val.pay_circle}</td>
                <td>{val.starting_date}</td>
                <td>{val.timelines}</td>
                <td>{get_two_names(val.assigned)}</td>
                <td>₹{val.cost}</td>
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
  )
}

export default ClientDetails
