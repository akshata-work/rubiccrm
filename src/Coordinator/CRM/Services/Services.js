import React, { useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/DeptService/DeptService.module.css'
import { Col, Row } from 'react-bootstrap'
import AddForm from './Component/AddForm'
import ListTable from './Component/ListTable'
function Services() {
  const [add_check,setAdd_check] = useState(false)
  return (
    <>
      <p className={styles.title}>
      Services
      </p>

      <Row className='m-0'>
        <Col lg={4} md={6}>
        <div className={`${styles.form_table_main_div} ${styles.form_table_scroll_div}`}>
        <p className={styles.sub_title}>
          Add Services
        </p>
        <AddForm setAdd_check={setAdd_check}/>
        </div>
        </Col>

        <Col lg={8} md={6} className={`${styles.list_tbl_col} ps-md-0`}>
        <div className={styles.form_table_main_div}>
        <p className={styles.sub_title}>
        Services List
        </p>
        <ListTable add_check={add_check} setAdd_check={setAdd_check}/>
        </div>
        </Col>
      </Row>
    </>
  )
}

export default Services
