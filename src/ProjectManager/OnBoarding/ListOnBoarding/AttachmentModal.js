import React from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';

//Icons
import { IoClose } from "react-icons/io5";

function AttachmentModal(props) {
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
           Attachment Names
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={props.onHide}/>
          
      </Modal.Header>
      <Modal.Body>
      
      <div className='d-flex gap-2 mb-2'>
      <p className={styles.add_form_label}>
       Upload Agreement:
      </p>
      
      {
        props.attachment_agree ?
        <a href={props.attachment_agree} target='_blank' rel="noopener noreferrer" 
          className={`${styles.add_form_label} text-decoration-none`}>
       {props.attachment_agree}
      </a>
      : 
      '-'
      }
      
      </div>

      <div className='d-flex gap-2 mb-2'>
      <p className={styles.add_form_label}>
       Other Document:
      </p>

      {
        props.attachment_doc ?
        <a href={props.attachment_doc} target='_blank' rel="noopener noreferrer" 
          className={`${styles.add_form_label} text-decoration-none`}>
       {props.attachment_doc}
      </a>
      : 
      '-'
      }
      </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default AttachmentModal
