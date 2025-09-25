import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'
import Modal from 'react-bootstrap/Modal';


import { Col, Form, InputGroup, Row } from 'react-bootstrap';
import { useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import { AddPayScale } from '../../../CommonData/AddPayScale';
import HostingService from './HostingService';
import OtherServices from './OtherServices';
function AddServices(props) {
    

   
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
          props.formData.services === 4 ?
          <HostingService props={props}/>
          :
          <OtherServices props={props}/>
        }
        
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default AddServices
