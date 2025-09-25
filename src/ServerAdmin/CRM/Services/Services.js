import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/DeptService/DeptService.module.css'
import { Col, Row } from 'react-bootstrap'
import AddForm from './Component/AddForm'
import ListTable from './Component/ListTable'
import { useLocation } from 'react-router-dom'
const MessageToast =lazy(()=>import('../../../SuperAdmin/CommonComponent/MessageToast'))

function Services() {
  const [add_check,setAdd_check] = useState(false)
  const [client_Id,setClient_Id] = useState('')
  const location = useLocation()
  useEffect(()=>{
    if(location.state !== null)
    {
       const {clientId} = location.state
       if(clientId !== '')
       {
        setClient_Id(clientId)
       }
    }
  },[location])

   //Toast
      const [toast_show,setToast_show] = useState(false)
      const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
      const [color,setColor] = useState('')
  return (
    <>
      <p className={styles.title}>
      Services
      </p>

      
        <div className={`${styles.form_table_main_div} mb-4`}>
        <p className={styles.sub_title}>
          Add Services
        </p>
        <AddForm setAdd_check={setAdd_check} 
                client_Id={client_Id} 
                setToast_show={setToast_show}
                setApi_del_ter_msg={setApi_del_ter_msg}
                setColor={setColor}/>
        </div>
        
        <div className={styles.form_table_main_div}>
        <p className={styles.sub_title}>
        Services List
        </p>
        <ListTable add_check={add_check} setAdd_check={setAdd_check}/>
        </div>
        

      {/* Toast */}
    {
      toast_show &&
    <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_del_ter_msg}
      color={color}/>
    }
    </>
  )
}

export default Services
