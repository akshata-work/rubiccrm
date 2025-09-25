import React, { useState } from 'react'

//Css
import styles from '../../styles/DeptService/DeptService.module.css'
import { Col, Row } from 'react-bootstrap'
import AddForm from './Component/AddForm'
import ListTable from './Component/ListTable'
import MessageToast from '../../CommonComponent/MessageToast'
function Department() {
  const [dept_check,setDept_check] = useState(false)
  //Toast
  const [toast_show,setToast_show] = useState(false)
  const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
  const [color,setColor] = useState('')
  return (
    <>
      <p className={styles.title}>
        Departments
      </p>

      <Row className='m-0'>
        <Col lg={4} md={6}>
        <div className={`${styles.form_table_main_div} ${styles.form_table_scroll_div}`}>
        <p className={styles.sub_title}>
          Add Department
        </p>
        <AddForm setDept_check={setDept_check}
                 setToast_show={setToast_show}
                 setApi_del_ter_msg={setApi_del_ter_msg}
                 setColor={setColor}/>
        </div>
        </Col>

        <Col lg={8} md={6} className={`${styles.list_tbl_col} ps-md-0`}>
        <div className={styles.form_table_main_div}>
        <p className={styles.sub_title}>
         Department List
        </p>
        <ListTable dept_check={dept_check} setDept_check={setDept_check}/>
        </div>
        </Col>
      </Row>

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

export default Department
