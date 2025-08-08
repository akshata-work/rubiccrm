import React, { useEffect } from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import GetServerDetailsAPI from '../../GetServerDetailsAPI';
import { useSelector } from 'react-redux';
import { ServerType } from '../../../../CommonData/ServerType';
import ClearAddDataModal from './ClearAddDataModal';
import button_loader from '../../../../assets/button_loader.gif'

function EditModal(props) {
  const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
   //FormData
           const [formData,setFormData] = useState({
            server_name: '',
            server_type: '',
            space: '',
            bandwidth: '',
            server_amount: '',
            renewal_date: '',
            note: '',
           })
       
           const [errors,setErrors] = useState({})

           //getting the data
           useEffect(()=>{
            getServerDetails()
           },[props.edit_id])
          
           const getServerDetails = async () =>
           {
              const res_data = await GetServerDetailsAPI(props.edit_id,auth_token,reg_id)
              if(res_data.status === '1')
              { 
               const data = res_data.data
                 setFormData({
                  server_name: data.name !== 'undefined' && data.name !== null ? data.name : '',
                  server_type: data.type !== 'undefined' && data.type !== null ? data.type : '',
                  space: data.space_gb !== 'undefined' && data.space_gb !== null ? data.space_gb : '',
                  bandwidth: data.bandwidth_gb !== 'undefined' && data.bandwidth_gb !== null ? data.bandwidth_gb : '',
                  server_amount: data.renewal_cost !== 'undefined' && data.renewal_cost !== null ? `₹${data.renewal_cost}` : '',
                  renewal_date: data.renewal_date !== 'undefined' && data.renewal_date !== null ? data.renewal_date : '',
                  note: data.description !== 'undefined' && data.description !== null ? data.description : '',
                 })
              }
              else
              {
                setFormData({
                  server_name: '',
                  server_type: '',
                  space: '',
                  bandwidth: '',
                  server_amount: '',
                  renewal_date: '',
                  note: '',
                 })
              }
           }
       
           // OnChange
           const [clear_check,setClear_check] = useState(true)
           const handleChange = (e) =>
           {
            
            props.setApi_del_msg('')
              const {name,value} = e.target
              setClear_check(value !== '' ? false : true)
              const newData = {...formData}
              if(name === 'server_amount')
              {
                  if(value === '')
                      {
                          newData[name] = '';
                         setFormData(newData) 
                        return
                      }
                      else
                      {
                        const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                        if ((numericValue.match(/\./g) || []).length > 1) 
                       {
                          e.target.value = ''
                          return; // Prevent the change if there's more than one dot
                        }
                        else
                        {
                          newData[name] = `₹${numericValue}`;
                          setFormData(newData) 
                        }
          
                      }
              }
              else if((name === 'space') || (name === 'bandwidth'))
                {
                  const val = e.target.value.replace(/[^0-9]/g, "");
                  newData[name] = val;
                  setFormData(newData) 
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
            const [save_check,setSave_check] = useState(false)
           const handleSubmit = async (e) =>
           {
              e.preventDefault()
              setSave_check(true)
              const formerrors = validate()
              if(Object.keys(formerrors).length > 0)
              {
               setErrors(formerrors)
               setSave_check(false)
              }
              else
              {
                try
                {
                  
                const res_body = {
                  reg_id: reg_id,
                  name: formData.server_name,
                  description: formData.note,
                  space_gb: formData.space,
                  bandwidth_gb: formData.bandwidth,
                  renewal_cost: formData.server_amount.replace('₹',''),
                  renewal_date: formData.renewal_date,
                  type: formData.server_type
                }
               // console.log('res_body:',res_body)
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/edit/${props.edit_id}?reg_id=${reg_id}`,{
                  method: 'PUT',
                  headers: {
                    'Content-Type' : 'application/json',
                    'x-auth-token' : auth_token
                  },
                  body: JSON.stringify(res_body)
                })
  
                const res_data = await response.json()
                //console.log('res_data:',res_data)
                if(res_data.status === '1')
                {
               setFormData({
                server_name: '',
                server_type: '',
                space: '',
                bandwidth: '',
                server_amount: '',
                renewal_date: '',
                note: '',
               })
               setSave_check(false)
               props.setToast_show(true)
               props.setApi_del_msg('Updated Successfully')
               props.setColor('green')
               props.onHide()
                }
                else
                {
                  setSave_check(false)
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
                server_name,
                server_type,
                space,
                bandwidth,
                server_amount,
                renewal_date,
                note,
               } = {...formData}
       
               const newErrors = {}
  
       
               if(server_name === '') {newErrors.server_name = 'Please enter the server name'}
      
               if(server_type === '') {newErrors.server_type = 'Please select the server type'}
      
               if(space === '') {newErrors.space = 'Please enter the space'}
  
               if(bandwidth === '') {newErrors.bandwidth = 'Please enter the bandwidth'}
  
               if(server_amount === '' || server_amount === '.' || server_amount === '₹' || server_amount === '₹.') 
                {newErrors.server_amount = 'Please enter the amount'}
               
               if(renewal_date === '') {newErrors.renewal_date = 'Please select the date'}
  
               if(note === '') {newErrors.note = 'Please enter the note'}
  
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
  //Server Type
     const sever_type_arr = ServerType
     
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
         Edit Server
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Server Name <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='server_name'
                       placeholder='Enter Server Name'
                       className={styles.add_form_input}
                       value={formData.server_name}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.server_name}/>
         <Form.Control.Feedback type='invalid'>
             {errors.server_name}
         </Form.Control.Feedback>
       </Form.Group>

     
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Server Type <span>*</span>
         </Form.Label>
         <Form.Select name='server_type'
                      className={styles.add_form_input}
                      value={formData.server_type}
                      style={{ color: formData.server_type === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.server_type === "" ? "13px" : "16px",
                        fontWeight: formData.server_type === "" ? "300px" : "400",  }}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.server_type}>
                     <option value='' disabled>Select</option>
                     {
                          sever_type_arr.length !== 0 ?
                          sever_type_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.server_type}
         </Form.Control.Feedback>
       </Form.Group>

       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Space (in GB) <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                         name='space'
                         className={styles.add_form_input}
                         value={formData.space}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.space}/>
            <Form.Control.Feedback type='invalid'>
                {errors.space}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Bandwidth (in GB) <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                         name='bandwidth'
                         className={styles.add_form_input}
                         value={formData.bandwidth}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.bandwidth}/>
            <Form.Control.Feedback type='invalid'>
                {errors.bandwidth}
            </Form.Control.Feedback>
          </Form.Group>
      
      <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Renewal Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                      name='renewal_date'
                      min={new Date().toISOString().split("T")[0]}
                      className={styles.add_form_input}
                      value={formData.renewal_date}
                      style={{ color: formData.renewal_date === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.renewal_date === "" ? "13px" : "16px",
                        fontWeight: formData.renewal_date === "" ? "300px" : "400", }}
                      onChange={(e)=> handleChange(e)}
                      isInvalid={!!errors.renewal_date}/>
         <Form.Control.Feedback type='invalid'>
             {errors.renewal_date}
         </Form.Control.Feedback>
       </Form.Group>


    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Server Amount <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='server_amount'
                       placeholder='Enter Server Amount'
                       className={styles.add_form_input}
                       value={formData.server_amount}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.server_amount}/>
         <Form.Control.Feedback type='invalid'>
             {errors.server_amount}
         </Form.Control.Feedback>
       </Form.Group>

   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Note <span>*</span>
         </Form.Label>
         <Form.Control as='textarea'
                       rows={5}
                       name='note'
                       placeholder='Enter address'
                       className={`${styles.add_form_input} h-auto`}
                       value={formData.note}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.note}/>
         <Form.Control.Feedback type='invalid'>
             {errors.note}
         </Form.Control.Feedback>
       </Form.Group>

     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`} 
            onClick={(e)=>handleSubmit(e)}
            style={{pointerEvents : save_check ? 'none' : 'auto'}}
             >
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               } 
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}>
        Cancel
     </button>
     </div>
   </Modal.Body>
   
 </Modal>

 {
                          close_modal &&
                          <ClearAddDataModal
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

export default EditModal
