import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CRM/ClientDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';
import { FaRegEdit } from "react-icons/fa";

//Image
import user_img_dummy from '../../assets/dummy_user_img.jpeg'
import { Col, Form, FormSelect, Row, Table } from 'react-bootstrap';

import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import { useSelector } from 'react-redux';
import { GetClientDetailAPI } from './GetClientDetailAPI';

import { AddStatusCRM } from '../../CommonData/AddStatusCRM';
import { format } from 'date-fns';
import { AddCRMDesignation } from '../../CommonData/AddCRMDesignation';
import { AddPayScale } from '../../CommonData/AddPayScale';
import useGetServices from '../../CustomHooks/useGetServices';
import Loader from '../../CommonComponents/Loader';
import useGetMyServices from './CommonFunction/useGetMyServices';
import useGetSubServices from '../../CustomHooks/useGetSubServices';
import useGetHosting from './CommonFunction/useGetHosting';

//Icons
import { RiIndeterminateCircleLine } from "react-icons/ri";
import { RiDeleteBin5Line } from "react-icons/ri";





//Modal
const Onboarding = lazy(() => import('./Onboarding'));
const EditModal = lazy(() => import('./Services/Modals/EditModal'));
const EditHostingModal = lazy(() => import('./DetailsCorrdServiceHostingModal/EditHostingModal')) ;
//Contact
const EditContactModal = lazy(() => import('./DetailsCorrdServiceHostingModal/EditContactModal')) ;
const AddContactModal = lazy(() => import('./DetailsCorrdServiceHostingModal/AddContactModal'));
const DeleteContactModal = lazy(() => import('./DetailsCorrdServiceHostingModal/DeleteContactModal')) ;
//End of Contact
const TerminationModal = lazy(() => import('./Services/Modals/TerminationModal')) ;
const MessageToast = lazy(() => import('../../SuperAdmin/CommonComponent/MessageToast')) ;

function ClientDetails() {
    const navigate = useNavigate()
    const location = useLocation()
    const [clientId,setClientId] = useState()

    const [service_modal,setService_modal] = useState(false)
    const [termination_modal,setTermination_modal] = useState(false);

    const [contact_modal,setContact_modal] = useState(false)
    const [contact_add_modal,setContact_add_modal] = useState(false)
    const [contact_del_modal,setContact_del_modal] = useState(false)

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
    },[location,termination_modal,service_modal,contact_modal,contact_add_modal,contact_del_modal])
   
    //Token
    const auth_token = useSelector((state) => state.crm_authData.token)
    const [loading,setLoading] = useState(false)
    const [clientData,setClientData] = useState({})
    const get_client_details = async (id) =>
    {
        const res_data = await GetClientDetailAPI(id,auth_token)
        console.log('res_data_detail:',res_data)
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
        name: "Digital Marketing",
        date: "13-Feb-23",
        by: "Project description",
        info:[
            {
                id: 1,
                name: 'Vikash Kumar',
                meeting_name: "Meeting with Design Team",
                desg: "Complete",
                date_by: " 12 November 2025, by Vikash Kumar"
            },
        ]
    },
    {
        id:  2,
        name: "Digital Marketing",
        date: "14-Feb-23",
        by: "Project description",
        info:[]
    }
   ]

   //Edit Page
   const edit_fun = () =>
   {
    navigate('/edit-client',{
      state: {
        edit_id_val: clientId
      }
    })
   }
   

   //Add Note
   const [add_note,setAdd_note] = useState(false)

    // Remark
    const [remark_data,setRemark_data] = useState([])

    //Get only first two name assigned to
    const get_two_names = (val) =>
    {
      const uniqueNames = [...new Set(val.split(',').map(name => name.trim()))];
      const result = uniqueNames.slice(0, 2).join(' , ') + ' ...';
      return result
    }
   
    // Onoarding
    const [onboarding,setOnboarding] = useState(false)

    //Status
    const status_arr = AddStatusCRM

    //Designation
    const desgn_arr = AddCRMDesignation

    const get_designation = (id) =>
    {
      if(desgn_arr.length !== 0)
      {
        const result = desgn_arr.filter((val) => val.value === parseInt(id))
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

    //Services
    const service_arr = useGetServices()

    const get_service = (id_val) =>
    {
      if(service_arr.length !== 0)
      {
        const result = service_arr.filter((val) => val.id === parseInt(id_val))
        if(result.length !== 0)
          {
              return result[0].service_name
          }
          else
          {
              return ''
          }
      }
    }

    //Pay cycle
    const pay_arr = AddPayScale

    const get_pay_cycle = (id_val) =>
    {
      if(pay_arr.length !== 0)
      {
        const result = pay_arr.filter((val) => val.value === id_val)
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

     //Get total Service
   const get_total_fun = () =>
    {
     const total =  my_service_arr.reduce((sum, amt) => amt.cost !== '' && amt.cost !== 'undefined' && amt.cost !== null ? 
     sum + parseFloat(amt.cost) : sum, 0).toFixed(2);
     return total
    }

    //Get total hosting
   const get_total_hosting_fun = () =>
    {
     const total =  my_hosting_arr.reduce((sum, amt) => amt.serverPackage.cost !== '' && 
                                                        amt.serverPackage.cost !== 'undefined' && amt.serverPackage.cost !== null ? 
     sum + parseFloat(amt.serverPackage.cost) : sum, 0).toFixed(2);
     return total
    }

    //State
  //API integration
  const get_state = (id_val) =>
    {
      return 'Goa'
    }

    //Get Services
    const my_service_arr = useGetMyServices(clientId,service_modal)
    //console.log('my_service_arr:',my_service_arr)

    //Get Hosting
    const my_hosting_arr = useGetHosting(clientId)

    //Get Sub Service
    const sub_service_arr = useGetSubServices()
    const getSubService = (id) =>
    {
       if(sub_service_arr.length !== 0)
       {
        const result = sub_service_arr.filter((val,index)=> val.id === id)
        if(result.length !== 0)
          {
              return result[0].service_name
          }
          else
          {
              return ''
          }
       }
    }

    //Edit service,coordination,hosting
    const [edit_service_id,setEdit_service_id] = useState()

    const [edit_hosting_id,setEdit_hosting_id] = useState()
    const [hosting_modal,setHosting_modal] = useState(false)

    const [edit_contact_id,setEdit_contact_id] = useState()

    const edit_cor_service_host_fun = (id,name) =>
    {
      if(name === 'service')
      {
        setEdit_service_id(id);
        setService_modal(true)
      }
      else if(name === 'hosting')
      {
        setEdit_hosting_id(id);
        setHosting_modal(true)
      }
      else if(name === 'contacts')
      {
        setEdit_contact_id(id);
        setContact_modal(true)
      }
    }

      //Termination
         //Toast
         const [toast_show,setToast_show] = useState(false)
         const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
         const [service_id,setService_id] = useState()
         const termination_fun = (id) =>
         {
           setService_id(id);
           setTermination_modal(true)
         }
  
   //Contact Add
   const add_contact = () =>
   {
    setContact_add_modal(true)
   }

   //Delete Add
   const delete_fun = (id) =>
    {
     setEdit_contact_id(id);
     setContact_del_modal(true)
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
        {/* <button className={`${styles.onboarding_btn} tbl_add_btn`} onClick={()=>setOnboarding(true)}>
          Onboarding
        </button> */}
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
              `₹ ${clientData.annual_revenue}` : ''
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
           Address
           </p>
           </Col>
           
           <Col md={10} xs={10} className={styles.details_addr_col_right}>
           <p className={styles.detail_content_info}>
           {
              clientData.street!== 'undefined' && clientData.street !== null ?
              clientData.street : ''
            },{
              clientData.city !== 'undefined' && clientData.city !== null ?
              clientData.city : ''
            },{
              clientData.state !== 'undefined' && clientData.state !== null ?
              get_state(clientData.state) : ''
            },{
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
        <div className={styles.client_detail_title_add_btn_main_div}>
        <p className={`${styles.detail_content_main_title} mb-0`}>
         Coordination Point
        </p>

        <button className={styles.client_detail_add_btn}
                onClick={()=>add_contact()}>
          + Add
        </button>
        </div>
          
          <div className={styles.detail_table_main_div}>
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Name</th>
          <th>Designation</th>
          <th>Email</th>
          <th>Phone No.</th>
          <th>Date of Birth</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {
            clientData.contacts.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}</td>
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

            <td>
            <div className={styles.client_serv_action_main_div}>

              {/* Edit */}
              <div className='action_view_edit_del_div'
                   onClick={()=>edit_cor_service_host_fun(val.id,'contacts')}>
                <FaRegEdit/>
                <div className='action_text_div'>
                Edit
                </div>
              </div>

              {/* Delete */}
              <div className='action_view_edit_del_div'
                   onClick={()=>delete_fun(val.id)}>
                <RiDeleteBin5Line/>
                <div className='action_text_div'>
                Delete
                </div>
              </div>
              </div>
            </td>

              </tr>
            })
        }
       
      </tbody>
        </Table>
       </div>
        
      </div>
       }
       {/* End of Coordination Point */}

        {/* Service Information */}
        {
        my_service_arr.length !== 0 &&
       <div className={styles.detail_content_main_div}>
         <div className={styles.client_detail_title_add_btn_main_div}>
                <p className={`${styles.detail_content_main_title} mb-0`}>
                Service Information
                </p>
        
                <button className={styles.client_detail_add_btn}
                        onClick={()=>navigate('/services')}>
                  + Add
                </button>
                </div>
          
          <div className={styles.detail_table_main_div}>
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Service</th>
          <th>Sub Service</th>
          <th>Pay Cycle </th>
          <th>Starting Date</th>
          <th>Timelines</th>
          {/* <th>Assigned</th> */}
          <th>Cost</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {
            my_service_arr.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}</td>
                <td>
                {
              val.mainService.service_name !== 'undefined' && val.mainService.service_name !== null ?
              val.mainService.service_name : ''
            }
                </td>
                <td>
                {
              val.sub_service_id !== 'undefined' && val.sub_service_id !== null ?
              getSubService(val.sub_service_id) : ''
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
              `₹ ${val.cost}` : ''
            }</td>
            <td>
              <div className={styles.client_serv_action_main_div}>
              {/* Edit */}
              <div className='action_view_edit_del_div'
                   onClick={()=>edit_cor_service_host_fun(val.id,'service')}
                   >
                <FaRegEdit/>
                <div className='action_text_div'>
                Edit
                </div>
              </div>

              {/* Termination */}
              <div className='action_view_edit_del_div' 
                   onClick={()=>termination_fun(val.id)}>
                  <RiIndeterminateCircleLine />
                  <div className='action_text_div'>
                  Terminate
                </div>
              </div>
              </div>
            </td>
              </tr>
            })
        }
       
      </tbody>
        </Table>
       </div>
        
        <p className={styles.detail_service_total}>
        Total Business Worth : ₹ {get_total_fun()}
        </p>
      </div>
       }
       {/* End of Service Information */}

       {/* Service Information */}
       {
        my_hosting_arr.length !== 0 &&
       <div className={styles.detail_content_main_div}>
        <p className={styles.detail_content_main_title}>
         Hosting Information 
        </p>
          
          <div className={styles.detail_table_main_div}>
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Service</th>
          <th>Server</th>
          <th>Server Type</th>
          <th>Package</th>
          <th>Purchase Date</th>
          <th>Expiry Date</th>
          {/* <th>Assigned</th> */}
          <th>Cost</th>
          {/* <th></th> */}
        </tr>
      </thead>
      <tbody>
        {
            my_hosting_arr.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}</td>
                <td>
                Hosting
                </td>
                <td>
                {
              val.server.name !== 'undefined' && val.server.name !== null ?
              val.server.name : ''
            }
                </td>

                <td>
                {
              val.server.type !== 'undefined' && val.server.type !== null ?
              val.server.type : ''
            }
                </td>

                <td>
                {
              val.serverPackage.package_name !== 'undefined' && val.serverPackage.package_name !== null ?
              val.serverPackage.package_name : ''
            }
                </td>
                <td>
                {
              val.purchase_date !== 'undefined' && val.purchase_date !== null ?
              format(new Date(val.purchase_date),'dd MMM, yyyy') : ''
            }
                </td>
                <td>
                {
              val.expiry_date !== 'undefined' && val.expiry_date !== null ?
              format(new Date(val.expiry_date),'dd MMM, yyyy') : ''
            }
                </td>
                {/* <td>{get_two_names(val.assigned)}</td> */}
                <td>
                {
               val.serverPackage.cost !== 'undefined' &&  val.serverPackage.cost !== null ?
              `₹ ${ val.serverPackage.cost}` : ''
            }</td>
            {/* <td>
             
              <div className='action_view_edit_del_div'
                   onClick={()=>edit_cor_service_host_fun(val.id,'hosting')}>
                <FaRegEdit/>
                <div className='action_text_div'>
                Edit
                </div>
              </div>
            </td> */}
              </tr>
            })
        }
       
      </tbody>
        </Table>
       </div>
        
        <p className={styles.detail_service_total}>
        Total Business Worth : ₹ {get_total_hosting_fun()}
        </p>
      </div>
       }
       {/* End of Service Information */}
      </Col>

      <Col lg={4} className='pe-0'>
     

      {/* Timeline */}
      <div className={styles.detail_timeline_meeting_main_div}>
        <p className={styles.detail_content_main_title}>
        Projects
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
                    {val.name !== 'undefined' && val.name !== null ? val.name : ''} - <span>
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
       {
        add_note &&
        <Form.Group className={styles.add_form_grp}>
            <Form.Control name='add_note'
                          placeholder='Enter Note'
                         className={styles.add_form_input}/>
          </Form.Group>
       }
      </div>
     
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
     {
      onboarding &&
      <Onboarding
      show={onboarding}
      onHide={()=>setOnboarding(false)}
      />
     }
    
    {
      service_modal &&
      <EditModal
      show={service_modal}
      onHide={() => setService_modal(false)}
      service_id={edit_service_id}
      />
    }
    

     {
      hosting_modal &&
      <EditHostingModal
      show={hosting_modal}
      onHide={()=>setHosting_modal(false)}
      edit_id={edit_hosting_id}
      hosting_data={my_hosting_arr}
      />
     }
     
     {/* Contact */}
     {
      contact_modal &&
      <EditContactModal
      show={contact_modal}
      onHide={()=>setContact_modal(false)}
      edit_id={edit_contact_id}
      contact_data={clientData}
      clientId={clientId}//This is company id passed in edit
      />
     }

     {
      contact_add_modal &&
      <AddContactModal
      show={contact_add_modal}
      onHide={()=>setContact_add_modal(false)}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      />
     }

     {
      contact_del_modal &&
      <DeleteContactModal
      show={contact_del_modal}
      onHide={()=>setContact_del_modal(false)}
      edit_id={edit_contact_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      />
     }
     {/* End of Contact */}

     {
      termination_modal &&
      <TerminationModal
      show={termination_modal}
      onHide={() => setTermination_modal(false)}
      service_id={service_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}/>
    }

     {/* Toast */}
     {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_ter_msg}
    />
    }
      {/* End of Modal */}

      {/* {console.log('clientid:',clientId)} */}
      </>
      :
      <Loader/>
    }
  </>
  )
}

export default ClientDetails
