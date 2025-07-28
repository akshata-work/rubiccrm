import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import ClearUpdateModal from './ClearUpdateModal';
import { TerminationUpcomingStatus } from '../../../CommonData/TerminationUpcomingStatus';

function TerminatedStatusModal(props) {
  //FormData
    const [formData,setFormData] = useState({
        status: props.treminated_status ? props.treminated_status === -1 ? '-1' : '1' : '',
        })
    const [errors,setErrors] = useState({})
      const auth_token = useSelector((state) => state.crm_authData.token)
      
   
  
  
    const [clear_check,setClear_check] = useState(true)
    const handleChange = (e) =>
    {
        const {name,value} = e.target
        setClear_check(value !== '' ? false : true)
  
        setFormData({
                ...formData,
                [name]: value
             })
  
         //Clearing errors
         if(!!errors[name])
         {
             setErrors({
                 ...errors,
                 [name]: null
             })
         }
    }
    //Submitt

    const save_fun = async () =>
    {
         const formerrors = validate()
        if(Object.keys(formerrors).length > 0)
       {
        setErrors(formerrors)
        }
        else //If returning true than submits
        {
          const res_body = {
             status: formData.status
          }
          //console.log('res_body:',res_body)
          try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/terminate/status/${props.terminate_id}`,{
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-auth-token': auth_token
                },
                body: JSON.stringify(res_body)
              })
              const res_data = await response.json()
              //console.log('res_data:',res_data)
              if(res_data.status === '1')
                {
                  props.setToast_show(true);
                  props.setApi_del_msg(res_data.message)
                  props.setColor('green')
                  props.onHide()
                }
                else
                {
                  props.setToast_show(true);
                  props.setApi_del_msg(res_data.message)
                  props.setColor('red')
                  props.onHide()
                }
            }
            catch(error)
            {
              console.error('Application error:',error)
            }
                
        } 
    }
  
    const validate = () => {
        const {status} = {...formData}
        const newErrors = {}

         if(status === '') {newErrors.status = 'Please select the status'}

         return newErrors
    };
  
  
    //Close Modal
    const [close_modal,setClose_modal] = useState(false)
     const close_fun = () =>
     {
          if(clear_check)
        {
          props.onHide()
        }
        else
        {
          setClose_modal(true)
        }
     }
  
     //Status
     const status_arr = TerminationUpcomingStatus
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
       Update Status
        </p>

        <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
      
  </Modal.Header>
  <Modal.Body>
     
      {/* Status */}
 <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Status <span>*</span>
            </Form.Label>
            <Form.Select name='status'
                         className={styles.add_form_input}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.status === "" ? "13px" : "16px",
                          fontWeight: formData.status === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.status}>
                        <option value='' disabled>Select</option>
                        {
                          status_arr.length !== 0 ?
                          status_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.status}
            </Form.Control.Feedback>
          </Form.Group>


    <div className={styles.add_btn_main_div}>
    <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>save_fun(e)}>
       Save
    </button>

    <button className={styles.close_btn} onClick={()=>close_fun()}>
       Cancel
    </button>
    </div>
  </Modal.Body>
  </Modal>
   {
    close_modal &&
    <ClearUpdateModal
    show={close_modal}
    onHide={()=>setClose_modal(false)}
    setFormData={setFormData}
    setErrors={setErrors}
    add_editOnHide={()=>props.onHide()}
    setClear_check={setClear_check}/>
   }
  </>
  )
}

export default TerminatedStatusModal
