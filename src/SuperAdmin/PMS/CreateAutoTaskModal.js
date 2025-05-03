import React from 'react'

//Css
import styles from '../styles/CommonCSS/AddModal.module.css'
import { Col, Form, Modal, Row } from 'react-bootstrap'
import { IoClose } from 'react-icons/io5'

function CreateAutoTaskModal(props) {

  //Close
  const close_fun = () =>
  {
    props.onHide()
  }

  return (
  <>
    <Modal
   {...props}
   size="lg"
   aria-labelledby="contained-modal-title-vcenter"
   centered
   className={styles.timeline_modal}>
   <Modal.Header className='d-flex justify-content-between align-items-center'>
    <p className={styles.timeline_modal_title}>
         Create Auto Task
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    {/* Check box design */}
    <div className={styles.create_auto_task_checkbox_main_div}>
      <Form.Check
            type='checkbox'
            name='auto_task'
            label='Web Design'
            className={styles.check_box}
                  />

     <Form.Check
            type='checkbox'
            name='auto_task'
            label='SEO'
            className={styles.check_box}
                  />
      
      <Form.Check
            type='checkbox'
            name='auto_task'
            label='Social Media'
            className={styles.check_box}
                  />

      <Form.Check
            type='checkbox'
            name='auto_task'
            label='Meta Ads'
            className={styles.check_box}
                  />
    </div>
    
    <Row className='mt-3'>
      <Col md={6}>
      <p className={styles.create_auto_task_serv_list}>
      Keyword Research
      </p>

      <p className={styles.create_auto_task_serv_list}>
      Competitor Research
      </p>
      </Col>

      <Col md={6}>
      <p className={styles.create_auto_task_serv_list}>
      Monthly SEO Audit
      </p>

      <p className={styles.create_auto_task_serv_list}>
      Image Optimization
      </p>
      </Col>
    </Row>
    
    {/* End of Check box design */}
     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`}>
        Create
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}>
        Cancel
     </button>
     </div>
   </Modal.Body>
   
 </Modal>


 </>
  )
}

export default CreateAutoTaskModal
