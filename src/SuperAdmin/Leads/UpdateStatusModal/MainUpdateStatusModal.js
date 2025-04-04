import React, { createContext } from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


import FollowUp from './FollowUp';
import Lost from './Lost';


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
            props.status_name === 'follow-up' &&
            <FollowUp props={props}/>
          }

          {
            props.status_name === 'lost' &&
            <Lost props={props}/>
          }
          
          
        </Modal>
        </>
  )
}

export default MainUpdateStatusModal
