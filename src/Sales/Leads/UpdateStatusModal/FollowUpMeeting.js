import React from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { FunUpdateAPI } from './FunUpdateAPI';
import { useSelector } from 'react-redux';
import { AddMeetingType } from '../../../CommonData/AddMeetingType';
import ClearFollowUpDataModal from './ClearFollowUpDataModal';

function FollowUpMeeting({props}) {
      //FormData
             const [formData,setFormData] = useState({
                meeting_date: "", 
                meeting_time: "", 
                meeting_title:"", 
                notes: '',
                meeting_type: '',
                expected_closure_date: '' //Pass this date in this function in ViewLeads open_update_modal
             })
         
             const [errors,setErrors] = useState({})
         
         
             // OnChange
             const [clear_check,setClear_check] = useState(true)
             const handleChange = (e) =>
             {
               
                const {name,value} = e.target
                setClear_check(value !== '' ? false : true)
                const newData = {...formData}
                const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
                const regex = /^[0-9:\-\s]*$/; //Allow only time
                if(urlPattern.test(value))
                  {
                    newData[name] = '';
                  setFormData(newData)
                  }
                  else
                  {
                     if(name === 'meeting_time')
                     {
                        if (regex.test(value)) 
                        {
                           newData[name] = value;
                           setFormData(newData) 
                        }
                        else
                        {
                           newData[name] = '';
                           setFormData(newData) 
                        }
                     }
                     else
                     {
                        newData[name] = value;
                        setFormData(newData) 
                     }
                    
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
             //Token
             const auth_token = useSelector((state)=>state.crm_authData.token)
             const reg_id = useSelector((state)=>state.crm_authData.reg_id)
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
                      //Call the API common one
                     const res_body ={
                     reg_id:reg_id,
                     lead_id: props.lead_id,
                     lead_status: 4, 
                     meeting_date: formData.meeting_date, 
                     meeting_time: formData.meeting_time, 
                      meeting_title:formData.meeting_title, 
                     notes:formData.notes, 
                     meeting_type: formData.meeting_type,
                     //expected_closure_date: formData.expected_closure_date uncomment once added in api
                     }
                     //console.log('res_body_update:',res_body)
                     const res_data = await FunUpdateAPI(res_body,auth_token) //pass body
                     //console.log('res_data:',res_data)
                     if(res_data.status === '1')
                     {
                        props.setStatus_update_check(true)
                       setFormData({
                        meeting_date: "", 
                        meeting_time: "", 
                        meeting_title:"", 
                        notes: '',
                        meeting_type: ''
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
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                  meeting_date, 
                  meeting_time, 
                  meeting_title, 
                  notes,
                  meeting_type
                 } = {...formData}
         
                 const newErrors = {}
         
                 if(meeting_date === '') {newErrors.meeting_date = 'Please select the meeting date'}
        
                 if(meeting_time === '') {newErrors.meeting_time = 'Please enter the meeting time'}

                 if(meeting_title === '') {newErrors.meeting_title = 'Please enter the meeting title'}

                 if(notes === '') {newErrors.notes = 'Please enter the notes'}

                 if(meeting_type === '') {newErrors.meeting_type = 'Please select the meeting type'}
        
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
//Meeting Type
const meeting_type_arr = AddMeetingType
  return (
    <>
       <Modal.Header className='d-flex justify-content-between align-items-center'>
           <p className={styles.timeline_modal_title}>
               Update Status
                </p>
    
                <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
              
          </Modal.Header>
          <Modal.Body>
              {/* Meeting Date */}
           <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Meeting Date <span>*</span>
                </Form.Label>
                <Form.Control type='date'
                              name='meeting_date'
                              min={new Date().toISOString().split("T")[0]}
                              className={styles.add_form_input}
                              value={formData.meeting_date}
                              style={{ color: formData.meeting_date === "" ? "#CBCBCB" : "#000000",
                                 fontSize: formData.meeting_date === "" ? "13px" : "16px",
                                 fontWeight: formData.meeting_date === "" ? "300px" : "400",  }} 
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.meeting_date}/>
                <Form.Control.Feedback type='invalid'>
                    {errors.meeting_date}
                </Form.Control.Feedback>
              </Form.Group>

            {/* Meeting Time */}
          <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Meeting Time <span>*</span>
                </Form.Label>
                <Form.Control type='text'
                              name='meeting_time'
                              placeholder='Enter meeting time'
                              className={styles.add_form_input}
                              value={formData.meeting_time}
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.meeting_time}/>
                <Form.Control.Feedback type='invalid'>
                    {errors.meeting_time}
                </Form.Control.Feedback>
              </Form.Group>

               {/* Meeting Title */}
          <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Meeting Title <span>*</span>
                </Form.Label>
                <Form.Control type='text'
                              name='meeting_title'
                              placeholder='Enter meeting title'
                              className={styles.add_form_input}
                              value={formData.meeting_title}
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.meeting_title}/>
                <Form.Control.Feedback type='invalid'>
                    {errors.meeting_title}
                </Form.Control.Feedback>
              </Form.Group>
              
    
              {/* Meeting Type */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
           Meeting Type <span>*</span>
            </Form.Label>
            <Form.Select name='meeting_type'
                         className={styles.add_form_input}
                         value={formData.meeting_type}
                         style={{ color: formData.meeting_type === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.meeting_type === "" ? "13px" : "16px",
                           fontWeight: formData.meeting_type === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.meeting_type}>
                        <option value='' disabled>Select</option>
                        {
                           meeting_type_arr.length !== 0 ?
                           meeting_type_arr.map((val,index)=>{
                              return <option value={val.value}>{val.name}</option>
                           })
                           :
                           <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.meeting_type}
            </Form.Control.Feedback>
          </Form.Group>

           <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Expected Closure Date
                    </Form.Label>
                    <Form.Control type='date'
                                  min={new Date().toISOString().split("T")[0]}
                                  name='expected_closure_date'
                                  className={styles.add_form_input}
                                  value={formData.expected_closure_date}
                                  style={{ color: formData.expected_closure_date === "" ? "#CBCBCB" : "#000000",
                                    fontSize: formData.expected_closure_date === "" ? "13px" : "16px",
                                    fontWeight: formData.expected_closure_date === "" ? "300px" : "400", }}
                                  onChange={(e)=> handleChange(e)}
                                   isInvalid={!!errors.expected_closure_date}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.expected_closure_date}
                    </Form.Control.Feedback>
                  </Form.Group>
    
           {/* Notes */}
          <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Notes <span>*</span>
                </Form.Label>
                <Form.Control as='textarea'
                              rows={3}
                              name='notes'
                              placeholder='Enter notes'
                              className={`${styles.add_form_input} h-auto`}
                              value={formData.notes}
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.notes}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.notes}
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

   {
      close_modal &&
      <ClearFollowUpDataModal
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

export default FollowUpMeeting
