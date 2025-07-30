import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CRM/ClientDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';

//Image
import { Col, Row, Table } from 'react-bootstrap';

import { GetFirstLetters } from '../../../CommonFunctions/GetFirstLetters';
import { useSelector } from 'react-redux';
import { GetClientDetailAPI } from './GetClientDetailAPI';

import { format } from 'date-fns';
import Loader from '../../../CommonComponents/Loader';

//Icons
import useGetIndustries from '../../../CustomHooks/useGetIndustries';
import { StateList } from '../../../CommonData/StateList';
import { CountryList } from '../../../CommonData/CountryList';

const MessageToast = lazy(() => import('../../../SuperAdmin/CommonComponent/MessageToast')) ;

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
          get_service_fun(client_id)
          get_hosting_fun(client_id)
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

    //Services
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
                //console.log('res_data_my_ser:',res_data)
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

    //Hosting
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
        return state_id_arr.value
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
    
    //Country List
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
   



      //Termination
         //Toast
         const [toast_show,setToast_show] = useState(false)
         const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
         const [color,setColor] = useState('')
        
  
  

   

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

     
     
  //Project Details page
        const proj_detail_fun = (id) =>
        {
           navigate('/project-details',{
            state: {
                projId: id
            }
           })
        }

    //Add Project
    const add_project_fun = (id) =>
    {
       navigate('/add-pms',{
            state: {
                clientId: id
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

    </div>
    {/* End of Top Bar */}

    {/* Content */}
    <Row className='m-0'>
      <Col lg={8} className={`${styles.content_info_col} ps-0 pe-0`}>
        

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
              clientData.city ?
              clientData.city : '-'
            }, {
              clientData.country ?
              get_country(clientData.country) : '-'
            },{
              ((clientData.state) && (clientData.country)) ?
              get_state(clientData.state,clientData.country) : '-'
            }, {
              clientData.pincode ?
              clientData.pincode : '-'
            }
           </p>
           </Col>
          </Row>
          
              </div>

        
      </div>

       

        {/* Service Information */}
        {
        my_service_arr.length !== 0 &&
       <div className={styles.detail_content_main_div}>
       <div className={styles.client_detail_title_add_btn_main_div}>
        <p className={`${styles.detail_content_main_title} mb-0`}>
        Service Information
        </p>

        
        </div>
          
          <div className={styles.detail_table_main_div}>
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
          <th></th>
          <th>Service</th>
          <th>Sub Service</th>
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
              
              </tr>
            })
        }
       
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
          <th>Purchase Date</th>
          <th>Expiry Date</th>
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
              </tr>
            })
        }

       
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
         <div className={styles.client_detail_title_add_btn_main_div}>
                <p className={`${styles.detail_content_main_title} mb-0`}>
                Projects
                </p>
        
                <button className={styles.client_detail_add_btn}
                        onClick={()=>add_project_fun(clientId)}>
                  + Add
                </button>
                </div>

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

     

      </Col>
    </Row>

    {/* End of Content */}

      {/* Modal */}
     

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
