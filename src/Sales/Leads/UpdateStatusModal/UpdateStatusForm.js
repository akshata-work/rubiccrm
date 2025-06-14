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
import useLeadStatus from '../../../CustomHooks/useLeadStatus';
import ClearUpdateStatusFormDataModal from './ClearUpdateStatusFormDataModal';

function UpdateStatusForm({props}) {
     //FormData
                 const [formData,setFormData] = useState({
                  lead_status: props.status_id,
                   notes: '',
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
                    
                    newData[name] = value;
                    setFormData(newData) 
             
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
                      lead_status: parseInt(formData.lead_status), 
                      notes:formData.notes,
                      //expected_closure_date: formData.expected_closure_date uncomment once added in api
                    }
                    //console.log('res_body_update:',res_body)
                    const res_data = await FunUpdateAPI(res_body,auth_token) //pass body
                    //console.log('res_data:',res_data)
                    if(res_data.status === '1')
                    {
                     props.setStatus_update_check(true)
                     setFormData({
                      lead_status: '',
                      notes: '',
                      expected_closure_date: ''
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
                  lead_status,
                  notes,
                } = {...formData}
        
                const newErrors = {}
        
                if(lead_status === '') {newErrors.lead_status = 'Please select the lead status'}
       
                if(notes === '') {newErrors.notes = 'Please enter the notes'}
   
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
   
   //Get lead status
   const lead_status_arr = useLeadStatus()
  return (
    <>
    <Modal.Header className='d-flex justify-content-between align-items-center'>
        <p className={styles.timeline_modal_title}>
            Update Status
             </p>
 
             <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
           
       </Modal.Header>
       <Modal.Body>
         {/* Lead Status */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Status <span>*</span>
            </Form.Label>
            <Form.Select name='lead_status'
                         className={styles.add_form_input}
                         value={formData.lead_status}
                         style={{ color: formData.lead_status === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.lead_status === "" ? "13px" : "16px",
                           fontWeight: formData.lead_status === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.lead_status}>
                        <option value='' disabled>Select</option>
                        {
                           lead_status_arr.length !== 0 ?
                           lead_status_arr.filter((val)=>val.id !== 1).map((val,index)=>{
                              return <option value={val.id}>{val.status_name}</option>
                           })
                           :
                           <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.lead_status}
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

        {/* notes */}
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
      <ClearUpdateStatusFormDataModal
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

export default UpdateStatusForm
