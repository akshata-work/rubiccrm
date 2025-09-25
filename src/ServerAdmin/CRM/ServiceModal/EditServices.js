import React, { useEffect, useRef,useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'
import Modal from 'react-bootstrap/Modal';
import { AddPayScale } from '../../../CommonData/AddPayScale';
import { Col, Form, Row } from 'react-bootstrap';
import HostingEditService from './HostingEditService';
import OtherServiceEdit from './OtherServiceEdit';
function EditServices(props) {
     
  return (
    <>
        <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className={styles.service_modal}>
           
            <Modal.Body>
                {
                  props.edit_service_id === 4 ?
                  <HostingEditService props={props}/>
                  :
                  <OtherServiceEdit props={props}/>
                }
            </Modal.Body>
            
          </Modal>
    </>
  )
}

export default EditServices
