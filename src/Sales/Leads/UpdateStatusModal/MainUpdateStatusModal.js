import React from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


import FollowUpMeeting from './FollowUpMeeting';
import UpdateStatusForm from './UpdateStatusForm';


function MainUpdateStatusModal(props) {
   
  return (
      <>
           <Modal
          {...props}
          size="md"
          aria-labelledby="contained-modal-title-vcenter"
          centered
          className={styles.timeline_modal}>
          
          {
            props.status_id === 4 ? //Check the id coming from GetLeadStatus currently this api is not given
            <FollowUpMeeting props={props}/>
            :
            <UpdateStatusForm props={props}/>
          }
          
          
        </Modal>
        </>
  )
}

export default MainUpdateStatusModal
