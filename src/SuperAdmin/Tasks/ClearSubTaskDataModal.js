import React from 'react'

import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/CloseModal.module.css'

function ClearSubTaskDataModal(props) {
  //Yes
    const yes_fun = () =>
    {
        props.setClear_check(true)
       
     props.setFormData({
                    subject: '',
                    due_date: '',
                    timeline: '',
                    priority: '',
                    status: '',
                    assigned_to: '',
                    category: '',
                    attachment_url: '',
                    desc: ''
                 })
     props.setErrors({
                    subject: '',
                    due_date: '',
                    timeline: '',
                    priority: '',
                    status: '',
                    assigned_to: '',
                    category: '',
                    attachment_url: '',
                    desc: ''
                 })

     props.onHide()

     props.add_editOnHide()

    }
  return (
    <>
      <Modal
      {...props}
      size="sm"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.close_modal}>
      <Modal.Header>
        <Modal.Title>
          Confirmation
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          Do you want to clear data?
        </p>
        
        <div className={styles.close_btn_main_div}>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>yes_fun()}>
           Yes
        </button>

        <button className={styles.close_modal_no_btn} onClick={props.onHide}>
           No
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default ClearSubTaskDataModal
