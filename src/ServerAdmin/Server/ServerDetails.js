import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Server/ServerDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from 'react-router-dom';
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { Col, Form, ProgressBar, Row, Tab, Table, Tabs } from 'react-bootstrap';

import { useSelector } from 'react-redux';
import GetServerDetailsAPI from './GetServerDetailsAPI';
import Loader from '../../CommonComponents/Loader';
import { format } from 'date-fns';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import Client from './ServerDetailTab/Client';
import Package from './ServerDetailTab/Package';



const EditModal = lazy(() => import('./Components/ListsServer/EditModal'));


function ServerDetails() {
   const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const navigate = useNavigate()
    const location = useLocation()
    const [serverId,setServerId] = useState()
    const [server_details,setServer_details] = useState({})
    const [loading,setloading] = useState(false)
    const [edit_modal,setEdit_modal] = useState(false)
    useEffect(()=>{
      if(location.state !== null)
      {
        const {server_id} = location.state
        setServerId(server_id)
        getServerDetailsAPI(server_id)
      }
    },[location,edit_modal])

    const getServerDetailsAPI = async(id) =>
    {
       const res_data = await GetServerDetailsAPI(id,auth_token,reg_id);
       if(res_data.status === '1')
       {
        setServer_details(res_data.data)
        setloading(true)
       }
       else
       {
        setloading(false)
       }
    }
    
      //Edit Modal
      //Toast
      const [toast_show,setToast_show] = useState(false)
      const [api_del_msg,setApi_del_msg] = useState('')
      const [color,setColor] = useState('')
      const edit_fun = () =>
      {
        setEdit_modal(true)
      }

  //Server Name
  const getServer_type = (id) =>
  {
    return 'AWS'
  }


  return (
    <>
    {
      loading ?
      <>
       {/* Top Bar */}
    <div className={styles.top_bar_main_div}>
      {/* User Info */}
      <div className='d-flex gap-4 align-items-center'>
        <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

       <p className={styles.top_bar_server_name}>
       {server_details.name !== 'undefined' && server_details.name !== null ?
            server_details.name : '-'
           }
       </p>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>edit_fun()}>
          Edit Server
         </button>

         {/* Dots */}
         {/* <button className={styles.top_bar_edit_btn}>
          <HiOutlineDotsHorizontal/>
         </button> */}
      </div>
    </div>
    {/* End of Top Bar */}

    {/* Content */}
    <>
    <div className={styles.serv_info_main_div}>
        {/* Overview */}
        <div className={styles.serv_info_div}>
         <p className={styles.serv_info_title}>
         Server Overview
         </p>

         {/* Div1 */}
         <Row>
            <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Server Name
           </p>
           </Col>
           
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.name !== 'undefined' && server_details.name !== null ?
            server_details.name : '-'
           }
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Type
           </p>
           </Col>
          
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.type !== 'undefined' && server_details.type !== null ?
            getServer_type(server_details.type) : '-'
           }
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Space (in GB)
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.space_gb !== 'undefined' && server_details.space_gb !== null ?
            server_details.space_gb : '-'
           }
           </p>
           </Col>
         </Row>

          {/* Div3 */}
          <Row>
          <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Bandwidth (in GB)
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.bandwidth_gb !== 'undefined' && server_details.bandwidth_gb !== null ?
            server_details.bandwidth_gb : '-'
           }
           </p>
            </Col>
         </Row>

        </div>

        {/* Specifications */}
        <div className={styles.serv_info_div}>
         <p className={styles.serv_info_title}>
         Server Specifications
         </p>

         {/* Div1 */}
         <Row>
            <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Cost
           </p>
           </Col>
           
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.renewal_cost !== 'undefined' && server_details.renewal_cost !== null ?
            `₹ ${server_details.renewal_cost}` : '-'
           }
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Renewal Date
           </p>
           </Col>
          
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.renewal_date ?
            format(new Date(server_details.renewal_date),'yyyy-MM-dd') : '-'
           }
           </p>
           </Col>
         </Row>

         {/* Div3 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Description
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           {server_details.description !== 'undefined' && server_details.description !== null ?
            server_details.description : '-'
           }
           </p>
           </Col>
         </Row>


        </div>
    </div>

    {/* Tabs */}
         <div className={`${styles.serv_info_div} mt-2`}>
      <Tabs
      defaultActiveKey="client"
      className={`${styles.dash_tab} mt-4`}
    >
      <Tab eventKey="client" title="Client">
        <Client serverId={serverId}/>
      </Tab>
      <Tab eventKey="package" title="Package">
         <Package serverId={serverId}/>
      </Tab>
    </Tabs>
    </div>

    </>

    {/* Modal */}
    {
      edit_modal &&
      <EditModal
      show={edit_modal}
      onHide={()=>setEdit_modal(false)}
      edit_id={serverId}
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

export default ServerDetails
