import React from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RenewalStatus } from '../../../CommonData/RenewalStatus';
import ClearStatusDataForm from './ClearStatusDataForm';
import { format } from 'date-fns';
import { FaCalendarAlt } from 'react-icons/fa';

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

function StatusModal(props) {
   //FormData
   const [formData,setFormData] = useState({
    renewal_status: '',
    renewal_date: '',
    renewal_remarks: '',
    next_renewal_date: ''
 })

 const [errors,setErrors] = useState({
    renewal_status: '',
    renewal_date: '',
    renewal_remarks: '',
    next_renewal_date: ''
 })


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
             [name]: ''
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
        //next_renewal_date: '' //Uncomment after adding in the api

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
        next_renewal_date,
     } = {...formData}

     const newErrors = {}


     if(renewal_status === '') {newErrors.renewal_status = 'Please select the status'}

     if(renewal_status === '1' && renewal_date === '') {newErrors.renewal_date = 'Please select the date'}

     if(renewal_remarks === '') {newErrors.renewal_remarks = 'Please enter the remarks'}

     if((dateRange.start === '' && dateRange.end === ''))
     {
       newErrors.next_renewal_date = 'Please enter the next renewal date'
     }

     return newErrors

 }

 //Close
 const [close_modal,setClose_modal] = useState(false)
  const close_fun = () =>
  {
    if((clear_check) && (dateRange.start === '' && dateRange.end === ''))
    {
       props.onHide()
    }
    else
    {
      setClose_modal(true)
    }
                                                               
  }


 //Renewal Status
 const renewal_arr = RenewalStatus

 //DateRange picker
 const [dateRange, setDateRange] = useState({ 
   start: '',
  end: '',
 });
 
   // Function to handle date selection
   const handleEvent = (event, picker) => {
     setDateRange({
       start: picker.startDate,
       end: picker.endDate
     });
 
     //Clearing Date range error
     setErrors({
      ...errors,
      next_renewal_date: ''
     })
   };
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
    Update Renewal Status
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

   {/* Next Renewal Date */}
    <Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
    Next Renewal Date <span>*</span>
    </Form.Label>

     <DateRangePicker onApply={handleEvent}  
                      initialSettings={{
                      minDate: format(new Date(),'MM/dd/yyyy'),
                      }}>
      <div className='dash_date_range_main_div'>
      <Form.Control type="text" 
                    className={styles.add_form_input}
                    placeholder='Select the Next Renewal Date'
                    
                    style={{
                      borderColor: errors.next_renewal_date === '' ? '#DCE0E4' : '#dc3545'
                    }}
                     value={
                            (dateRange.start !== '' && dateRange.end !== '') ?
                            `${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`
                            : ''
                          }
                             />
      <FaCalendarAlt className='dash_cal_icon'/>
    
          </div>
              </DateRangePicker>
    {
      errors.next_renewal_date !== '' &&
      <p className='error_form_msg'>
        {errors.next_renewal_date}
      </p>
    }
    </Form.Group>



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


<div className={styles.renewal_update_status_add_cancel_btn_main_div}>
  <p className={`${styles.add_form_label} mb-0`}>
    Expiry Date: {props.expiry_date ? format(new Date(props.expiry_date),'dd-MM-yyyy') : ''} 
  </p>

  <div className={styles.renewal_update_status_add_cancel_btn_div}>
<button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
   Save
</button>

<button className={styles.close_btn} onClick={()=>close_fun()}>
   Cancel
</button>
</div>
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

{/* {console.log('dateRange:',dateRange)} */}
</>
)
}

export default StatusModal
