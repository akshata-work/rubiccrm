import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';

//Icons
import { IoClose } from "react-icons/io5";

function AttachmentModal(props) {
  return (
    <>
       <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.timeline_modal}>
      <Modal.Header className='d-flex justify-content-between align-items-center'>
       <p className={styles.timeline_modal_title}>
           Attachment Names
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={props.onHide}/>
          
      </Modal.Header>
      <Modal.Body>
      
      <div className='d-flex gap-2'>
      <p className={styles.add_form_label}>
       1.
      </p>

      <p className={styles.add_form_label}>
       Attachment name
      </p>
      </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default AttachmentModal
