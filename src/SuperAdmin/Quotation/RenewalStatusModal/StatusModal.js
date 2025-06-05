import React from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RenewalStatus } from '../../../CommonData/RenewalStatus';
import ClearStatusDataForm from './ClearStatusDataForm';

function StatusModal(props) {
   //FormData
   const [formData,setFormData] = useState({
    renewal_status: '',
    renewal_date: '',
    renewal_remarks: '',
 })

 const [errors,setErrors] = useState({})


 // OnChange
 const [clear_check,setClear_check] = useState(true)
 const handleChange = (e) =>
 {
    props.setApi_del_msg('')
    
    const {name,value} = e.target
    setClear_check(value !== '' ? false : true)
    const newData = {...formData}
    if(name === 'renewal_status')
    {
        if(value !== '1')
        {
          setFormData({
            ...formData,
            renewal_status: value,
            renewal_date: ''
          })
        }
        else
        {
            newData[name] = value;
            setFormData(newData)
        }
    }
    else
    {
        newData[name] = value;
        setFormData(newData)
    }
            

     //Clearing errors
     if(!!errors[name])
     {
         setErrors({
             ...errors,
             [name]: null
         })
     }
 }
 // End of OnChange

 //On Submit
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const auth_token = useSelector((state)=>state.crm_authData.token)
 const handleSubmit = async (e) =>
 {
    e.preventDefault()
    const formerrors = validate()
    if(Object.keys(formerrors).length > 0)
    {
     setErrors(formerrors)
    }
    else
    {
    
      try
      {
        
      const res_body = {
        client_service_id: props.client_id,
        renewal_status: formData.renewal_status,
        ...(formData.renewal_status === '1' && {
          renewal_date: formData.renewal_date,
        }),
        renewal_remarks: formData.renewal_remarks,
      }
      //console.log('res_body:',res_body)
      
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/renewal/update`,{
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json',
          'x-auth-token' : auth_token
        },
        body: JSON.stringify(res_body)
      })

      const res_data = await response.json()
      //console.log('res_data:',res_data)
      if(res_data.status === 1) //informed about adding status '1' in response
      {
        setFormData({
            renewal_status: '',
            renewal_date: '',
            renewal_remarks: '',
         })
      props.setToast_show(true)
      props.setApi_del_msg(res_data.message)
      props.setColor('green')
      props.onHide()
      }
      else
      {
        props.setToast_show(true)
        props.setApi_del_msg(res_data.error)
        props.setColor('red')
        props.onHide()
      }
    }
    catch(error)
    {
      console.error('API error:',error)
    }
     

    }
 }

 //Validate
 const validate = () =>
 {
     const {
        renewal_status,
        renewal_date,
        renewal_remarks,
     } = {...formData}

     const newErrors = {}


     if(renewal_status === '') {newErrors.renewal_status = 'Please select the status'}

     if(renewal_status === '1' && renewal_date === '') {newErrors.renewal_date = 'Please select the date'}

     if(renewal_remarks === '') {newErrors.renewal_remarks = 'Please enter the remarks'}

     return newErrors

 }

 //Close
 const [close_modal,setClose_modal] = useState(false)
  const close_fun = () =>
  {
    if(!clear_check)
    {
      setClose_modal(true)
    }
    else
    {
      props.onHide()
    }
                                                               
  }


 //Renewal Status
 const renewal_arr = RenewalStatus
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
  {/* Renewal Status */}
  <Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
    Renewal Status <span>*</span>
    </Form.Label>
    <Form.Select name='renewal_status'
                 className={styles.add_form_input}
                 value={formData.renewal_status}
                 style={{ color: formData.renewal_status === "" ? "#CBCBCB" : "#000000",
                  fontSize: formData.renewal_status === "" ? "13px" : "16px",
                  fontWeight: formData.renewal_status === "" ? "300px" : "400", }} 
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.renewal_status}>
                <option value='' disabled>Select</option>
                {
                  renewal_arr.length !== 0 ?
                  renewal_arr.map((val,index)=>{
                    return <option value={val.value} key={index}>{val.name}</option>
                  })
                  :
                  <option value='' disabled>0 Data</option>
                }
                
    </Form.Select>
    <Form.Control.Feedback type='invalid'>
        {errors.renewal_status}
    </Form.Control.Feedback>
  </Form.Group>

 

   {/* Date */}
   {
    formData.renewal_status === '1' &&
    <Form.Group className={styles.add_form_grp}>
        <Form.Label className={styles.add_form_label}>
        Renewal Date <span>*</span>
        </Form.Label>
        <Form.Control type='date'
                      min={new Date().toISOString().split("T")[0]}
                      name='renewal_date'
                      className={styles.add_form_input}
                      value={formData.renewal_date}
                      style={{ color: formData.renewal_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.renewal_date === "" ? "13px" : "16px",
                        fontWeight: formData.renewal_date === "" ? "300px" : "400",  }}
                      onChange={(e)=> handleChange(e)}
                      isInvalid={!!errors.renewal_date}/>
        <Form.Control.Feedback type='invalid'>
            {errors.renewal_date}
        </Form.Control.Feedback>
      </Form.Group>
   }


{/* Remarks */}
<Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
    Remarks <span>*</span>
    </Form.Label>
    <Form.Control as='textarea'
                  rows={3}
                  name='renewal_remarks'
                  placeholder='Enter remarks'
                  className={`${styles.add_form_input} h-auto`}
                  value={formData.renewal_remarks}
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.renewal_remarks}/>
    <Form.Control.Feedback type='invalid'>
        {errors.renewal_remarks}
    </Form.Control.Feedback>
  </Form.Group>


<div className={styles.add_btn_main_div}>
<button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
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
  <ClearStatusDataForm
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

export default StatusModal
