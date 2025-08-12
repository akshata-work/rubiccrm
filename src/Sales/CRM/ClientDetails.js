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
import { AddPayScale } from '../../CommonData/AddPayScale';
import Loader from '../../CommonComponents/Loader';

//Icons
import { RiIndeterminateCircleLine } from "react-icons/ri";
import { RiDeleteBin5Line } from "react-icons/ri";
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import UpdateStatusModal from './ListActionModal/UpdateStatusModal';
import { StateList } from '../../CommonData/StateList';
import { CountryList } from '../../CommonData/CountryList';
import useDesignation from '../../CustomHooks/useDesignation';





//Modal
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

    const [updateStatusModal,setUpdateStatusModal] = useState(false)

     

    useEffect(()=>{
      if(location.state !== null)
      {
        const {client_id} = location.state;
        if(client_id !== '')
        {
          setClientId(client_id)
          get_client_details(client_id)
          get_service_fun(client_id)
          get_hosting_fun(client_id)
        }
      }
      else
      {
        navigate('/view-clients')
      }
    },[location,termination_modal,
       service_modal,contact_modal,
       contact_add_modal,contact_del_modal,
       updateStatusModal])
   
    //Token
    const auth_token = useSelector((state) => state.crm_authData.token)
    const [loading,setLoading] = useState(false)
    const [clientData,setClientData] = useState({})
    const [my_service_arr,setMy_service_arr] = useState([])
    const [my_hosting_arr,setMy_hosting_arr] = useState([])
    const get_client_details = async (id) =>
    {
        const res_data = await GetClientDetailAPI(id,auth_token)
        //console.log('res_data_detail:',res_data)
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
   
    //Service Array
      const get_service_fun = async (id) =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/services/${id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                //  console.log(`${process.env.REACT_APP_BASE_URL}client/services/${id}`)
                //  console.log('res_data_my_ser:',res_data)
                 if(res_data.status === '1')
                 {
                    setMy_service_arr(res_data.data)
                 }
                 else
                 {
                    setMy_service_arr([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
      //Hosting Array
      const get_hosting_fun = async (id) =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/hostings/${id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 if(res_data.status === '1')
                 {
                    setMy_hosting_arr(res_data.data)
                 }
                 else
                 {
                    setMy_hosting_arr([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }

   //Edit Page
   const edit_fun = () =>
   {
    navigate('/edit-client',{
      state: {
        edit_id_val: clientId
      }
    })
   }
   



    //Get only first two name assigned to
    const get_two_names = (val) =>
    {
      const uniqueNames = [...new Set(val.split(',').map(name => name.trim()))];
      const result = uniqueNames.slice(0, 2).join(' , ') + ' ...';
      return result
    }
   

    //Status
    const status_arr = AddStatusCRM

    //Designation
    const desgn_arr = useDesignation()

    const get_designation = (id) =>
    {
      //Id have changed since designation are coming from api
      if(desgn_arr.length !== 0)
      {
        const result = desgn_arr.filter((val) => val.id === parseInt(id))
        if(result.length !== 0)
          {
              return result[0].designation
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
     const total =  my_hosting_arr.reduce((sum, amt) => amt.serverPackage && amt.serverPackage.cost !== '' && 
                                                        amt.serverPackage.cost !== 'undefined' && amt.serverPackage.cost !== null ? 
     sum + parseFloat(amt.serverPackage.cost) : sum, 0).toFixed(2);
     return total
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
         const [color,setColor] = useState('')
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

    //Industry type
    const industry_type = useGetIndustries()

    const get_industry_type = (id_val) =>
    {
      if(industry_type.length !== 0)
      {
        const result = industry_type.filter((val) => val.id === parseInt(id_val))
        if(result.length !== 0)
          {
              return result[0].industry_name
          }
          else
          {
              return ''
          } 
      }
    }

    const service_pg = () =>
      {
        navigate('/services',{
          state: {
            clientId: clientId
          }
        })
      }

      const [reffer_user,setReffer_user] = useState([])
      useEffect(()=>{
        getUser()
      },[])
                            
      const getUser = async() =>
      {
        try
        {
          const res_data = await GetUserList(auth_token);
          //console.log('user list:',res_data)
          if(res_data.status === '1')
          {
            setReffer_user(res_data.data)
          }
          else 
          {
            setReffer_user([])
          }
          }
          catch(error)
          {
            console.error('API error:',error)
          }
      }

      
     
      const getReferName = (id) =>
      {
        if(id !== '0')
        {
          const referredUser = reffer_user.find(val => val.id === parseInt(id)); //if reffer_user is empty array or match is not found than it will return undefined
          if(referredUser)
          {
            return `${referredUser.first_name} ${referredUser.last_name}`
          }
          else
          {
            return '-'
          }
        }
        else
        {
          return 'Other'
        }
      }
    
      //Update Status
       const update_status = () =>
  {
    setUpdateStatusModal(true)
  }

  //Project Details page
        const proj_detail_fun = (id) =>
        {
           navigate('/project-details',{
            state: {
                projId: id
            }
           })
        }

    //Quotation Detail page
    const quotation_detail_fun = (id) =>
    {
      navigate('/quotation-details',{
        state: {
            quotation_id: id
        }
      })
    }

    //Proforma details
    const proforma_detail_fun = (id) =>
        {
          navigate('/proforma-details',{
            state: {
                proforma_id: id
            }
          })
        }

        //First Name,Last Name
          // const fname = useSelector((state)=>state.crm_authData.fname)
          // const lname = useSelector((state)=>state.crm_authData.lname)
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
          GetFirstLetters(clientData.company_name) :'-'
          }
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>
                {
                  clientData.company_name !== 'undefined' && clientData.company_name !== null ?
                  clientData.company_name : '-'
                }
              </span>
              </p>
          </div>
        </div>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
        
         {/* Update Status */}
         <button className={`${styles.top_bar_edit_btn} ${styles.top_bar_update_btn}`}
                 onClick={()=>update_status()}>
          Update Status
         </button>

          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>edit_fun()}>
          Edit Profile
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
              clientData.email  ?
              clientData.email : '-'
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
              clientData.phone_no  ?
              clientData.phone_no : '-'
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
           <p className={styles.detail_content_info}>
           {
              clientData.status !== 'undefined' &&  clientData.status !== null ?
              clientData.status === 1 ? 'Active' : 'In Active' : '-'
            }
            </p>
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
              clientData.company_name ?
              clientData.company_name : '-'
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
              clientData.industry_type ?
              get_industry_type(clientData.industry_type) : '-'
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
              clientData.website_url ?
              clientData.website_url : '-'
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
              clientData.email ?
              clientData.email : '-'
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
              clientData.phone_no ?
              clientData.phone_no : '-'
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
              clientData.mobile_no ?
              clientData.mobile_no : '-'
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
              clientData.no_of_employees ?
              clientData.no_of_employees : '-'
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
              clientData.annual_revenue ?
              `₹ ${clientData.annual_revenue}` : '-'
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
              clientData.gst_no ?
              clientData.gst_no : '-'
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
           clientData.referred_by && reffer_user.length !== 0 ? getReferName(clientData.referred_by): '-'
          }
           </p>
           </Col>
          </Row>

          {/* <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Created By
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={`${styles.detail_content_info} mb-1`}>
           {
             `${fname} ${lname}`
            }
           </p>
           <p className={`${styles.detail_content_info} ${styles.detail_content_info_date}`}>
           {
              clientData.created_date ?
              format(new Date(clientData.created_date),'EEE, dd LLL yyyy hh:mm 	aa')  : '-'
            }
           </p>
           </Col>
          </Row> */}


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
              clientData.street ?
              clientData.street : '-'
            }, {
              clientData.country ?
              get_country(clientData.country) : '-'
            },{
              ((clientData.state) && (clientData.country)) ?
              get_state(clientData.state,clientData.country) : '-'
            },{
              clientData.city ?
              clientData.city : '-'
            }, {
              clientData.pincode ?
              clientData.pincode : '-'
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
              val.full_name ?
              val.full_name : '-'
            }
                </td>
                <td>
                {
              val.designation ?
              get_designation(val.designation) : '-'
            }
                </td>
                <td>
                {
              val.email ?
              val.email : '-'
            }
                </td>
                <td>
                {
              val.phone ?
              val.phone : '-'
            }
                </td>
                <td>
                {
              val.dob ?
              format(new Date(val.dob),'dd MMM, yyyy') : '-'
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
              <div className='action_view_edit_del_div action_view_del_ter_div'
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
                onClick={()=>service_pg()}>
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
                {val.mainService ?
              val.mainService.service_name !== 'undefined' && val.mainService.service_name !== null ?
              val.mainService.service_name : '-' : '-'
            }
                </td>
                <td>
                {val.subService ? 
              val.subService.service_name !== 'undefined' && val.subService.service_name !== null ?
              val.subService.service_name : '-' :'-'
            }
                </td>
                <td>
                {
              val.pay_cycle !== 'undefined' && val.pay_cycle !== null ?
              <div className='label_main_div'>
              {GetFirstLetters(get_pay_cycle(val.pay_cycle)) }
              <div className='label_text_div'>
                {get_pay_cycle(val.pay_cycle)}
                </div>
                </div>
                : '-'
            }
                </td>
                <td>
                {
              ((val.starting_date) && (val.starting_date !== "Invalid date")) ?
              format(new Date(val.starting_date),'dd MMM, yyyy') : '-'
            }
                </td>
                {/* <td>{get_two_names(val.assigned)}</td> */}
                <td>
                {
              val.cost !== 'undefined' && val.cost !== null ?
              `₹ ${val.cost}` : '-'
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
              <div className='action_view_edit_del_div action_view_del_ter_div' 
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
       <tr>
        <td colSpan={5} className={styles.detail_service_total}>
       
        Total Business Worth : 
        
        </td>

        <td colSpan={1} className={styles.detail_service_total}
            style={{textAlign: 'left'}}>
          ₹ {get_total_fun()}
        </td>
       </tr>
      </tbody>
        </Table>
       </div>
        
        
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
              val.server.name ?
              val.server.name : '-'
            }
                </td>

                <td>
                {
              val.server.type ?
              val.server.type : '-'
            }
                </td>

                <td>
                {
                  val.serverPackage ?
              val.serverPackage.package_name !== 'undefined' && val.serverPackage.package_name !== null ?
              val.serverPackage.package_name : '-' : '-'
            }
                </td>
                <td>
                {
              val.purchase_date ?
              format(new Date(val.purchase_date),'dd MMM, yyyy') : '-'
            }
                </td>
                <td>
                {
              ((val.expiry_date) && (val.expiry_date !== "Invalid date")) ?
              format(new Date(val.expiry_date),'dd MMM, yyyy') : '-'
            }
                </td>
                {/* <td>{get_two_names(val.assigned)}</td> */}
                <td>
                {
                  val.serverPackage ? 
               val.serverPackage.cost !== 'undefined' &&  val.serverPackage.cost !== null ?
              `₹ ${ val.serverPackage.cost}` : '-' : '-'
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

        <tr>

           <td colSpan={7} className={styles.detail_service_total}>
       
        Total Business Worth : 
        
        </td>

        <td colSpan={1} className={styles.detail_service_total}
            style={{textAlign: 'left'}}>
          ₹ {get_total_hosting_fun()}
        </td>
       
       </tr>
       
      </tbody>
        </Table>
       </div>
        
        {/* <p className={styles.detail_service_total}>
        Total Business Worth : ₹ {get_total_hosting_fun()}
        </p> */}
      </div>
       }
       {/* End of Service Information */}
      </Col>

      <Col lg={4} className='pe-0'>
     

      {/* Project */}
      <div className={styles.detail_timeline_meeting_main_div}>
        <p className={styles.detail_content_main_title}>
        Projects
        </p>

        {/* TimeLine */}
        {
          clientData.projects.length !== 0 ?
          clientData.projects.map((val,index) => {
              return <div className={styles.detail_timeline_data_div} key={index}>
                <div className={styles.timeline_dot_main_div}>
                  <div className={styles.timeline_dots_div}></div>
                  {/* {
                     index !== clientData.projects.length - 1 &&
                     <div className={styles.timeline_dot_divider}></div>
                  } */}
                </div>
    
                {/* Data */}
                <div>
                    <p className={styles.timeline_title}>
                      {
                        val.project_name ? <span style={{cursor: 'pointer'}}
                            onClick={() => proj_detail_fun(val.id)}>{val.project_name}</span> : '-'
                      } : <span>
                      {val.due_date ? format(new Date(val.due_date),'dd-MM-yyyy') : '-'}
                      </span>
                    </p>
    
                    {/* <p className={styles.timeline_by}>
                    {val.by ? val.by : '-'}
                    </p> */}
                    
                    {/* Timeline Detail */}
                    {/* {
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
                              {info_val.meeting_name  ? 
                              info_val.meeting_name : '-'}
                              </p>
                              <p className={styles.timeline_info_lead}>
                              {info_val.desg  ? 
                              info_val.desg : '-'} <span>.</span> {info_val.date_by ? 
                                  info_val.date_by : '-'}                    
                              </p>
                            </div>
                          </div>
                      })
                    } */}
                </div>
              </div>
          })
          :
          <div className={styles.no_data_found_main_div}>
                  No Projects found for this client
          </div>
        }
        {/* End of TimeLine */}

        

      </div>

       {/* Quotation */}
      <div className={`${styles.detail_timeline_meeting_main_div} ${styles.detail_quotation_main_div}`}>
        <p className={styles.detail_content_main_title}>
        Quotation
        </p>

        {/* TimeLine */}
        {
          clientData.quotations.length !== 0 ?
          clientData.quotations.map((val,index) => {
              return <div className={styles.detail_timeline_data_div} key={index}>
                <div className={styles.timeline_dot_main_div}>
                  <div className={styles.timeline_dots_div}></div>
                  {/* {
                     index !== clientData.quotations.length - 1 &&
                     <div className={styles.timeline_dot_divider}></div>
                  } */}
                </div>
    
                {/* Data */}
                <div>
                    <p className={styles.timeline_title}>
                      {
                        val.quotation_number ? <span style={{cursor: 'pointer'}}
                            onClick={() => quotation_detail_fun(val.id)}>{val.quotation_number}</span> : '-'
                      } : <span>
                      {val.quotation_date ? format(new Date(val.quotation_date),'dd-MM-yyyy') : '-'}
                      </span>
                    </p>
    
                    {/* <p className={styles.timeline_by}>
                    {val.by ? val.by : '-'}
                    </p> */}
                    
                    {/* Timeline Detail */}
                    {/* {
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
                              {info_val.meeting_name  ? 
                              info_val.meeting_name : '-'}
                              </p>
                              <p className={styles.timeline_info_lead}>
                              {info_val.desg  ? 
                              info_val.desg : '-'} <span>.</span> {info_val.date_by ? 
                                  info_val.date_by : '-'}                    
                              </p>
                            </div>
                          </div>
                      })
                    } */}
                </div>
              </div>
          })
          :
          <div className={styles.no_data_found_main_div}>
                  No Quotation found for this client
          </div>
        }
        {/* End of TimeLine */}

        

      </div>

      {/* Proforma */}
      <div className={`${styles.detail_timeline_meeting_main_div} ${styles.detail_proforma_main_div}`}>
        <p className={styles.detail_content_main_title}>
        Proforma
        </p>

        {
          clientData.proforma_invoices.length !== 0 ?
          clientData.proforma_invoices.map((val,index) => {
              return <div className={styles.detail_timeline_data_div} key={index}>
                <div className={styles.timeline_dot_main_div}>
                  <div className={styles.timeline_dots_div}></div>
                  {/* {
                     index !== clientData.proforma_invoices.length - 1 &&
                     <div className={styles.timeline_dot_divider}></div>
                  } */}
                </div>
    
                {/* Data */}
                <div>
                    <p className={styles.timeline_title}>
                      {
                        val.invoice_number ? <span style={{cursor: 'pointer'}}
                            onClick={() => proforma_detail_fun(val.id)}>{val.invoice_number}</span> : '-'
                      } : <span>
                      {val.invoice_date ? format(new Date(val.invoice_date),'dd-MM-yyyy') : '-'}
                      </span>
                    </p>
    
                    {/* <p className={styles.timeline_by}>
                    {val.by ? val.by : '-'}
                    </p> */}
                    
                    {/* Timeline Detail */}
                    {/* {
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
                              {info_val.meeting_name  ? 
                              info_val.meeting_name : '-'}
                              </p>
                              <p className={styles.timeline_info_lead}>
                              {info_val.desg  ? 
                              info_val.desg : '-'} <span>.</span> {info_val.date_by ? 
                                  info_val.date_by : '-'}                    
                              </p>
                            </div>
                          </div>
                      })
                    } */}
                </div>
              </div>
          })
          :
          <div className={styles.no_data_found_main_div}>
                  No Proforma found for this client
          </div>
        }
        {/* End of TimeLine */}

        

      </div>
     

      </Col>
    </Row>

    {/* End of Content */}

      {/* Modal */}
     
    {
        updateStatusModal &&
        <UpdateStatusModal
        show={updateStatusModal}
        onHide={()=> setUpdateStatusModal(false)}
        client_id={clientId}
        setApi_del_msg={setApi_del_ter_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }

    {
      service_modal &&
      <EditModal
      show={service_modal}
      onHide={() => setService_modal(false)}
      service_id={edit_service_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
    }
    

     {
      hosting_modal &&
      <EditHostingModal
      show={hosting_modal}
      onHide={()=>setHosting_modal(false)}
      edit_id={edit_hosting_id}
      hosting_data={my_hosting_arr}
      setColor={setColor}/>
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
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
     }

     {
      contact_add_modal &&
      <AddContactModal
      show={contact_add_modal}
      onHide={()=>setContact_add_modal(false)}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
     }

     {
      contact_del_modal &&
      <DeleteContactModal
      show={contact_del_modal}
      onHide={()=>setContact_del_modal(false)}
      edit_id={edit_contact_id}
      setApi_del_ter_msg={setApi_del_ter_msg}
      setToast_show={setToast_show}
      setColor={setColor}/>
     }
     {/* End of Contact */}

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

     {/* Toast */}
     {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_ter_msg}
    color={color}/>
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
