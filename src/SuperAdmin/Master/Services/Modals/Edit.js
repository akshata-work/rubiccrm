import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'
import { useSelector } from 'react-redux'

import Modal from 'react-bootstrap/Modal';
//Icons
import { IoClose } from "react-icons/io5";
import GetServiceList from '../GetServiceList'
import useGetDepartments from '../../../../CustomHooks/useGetDepartments'
import useGetServices from '../../../../CustomHooks/useGetServices'
import ClearEditFormDataModal from './ClearEditFormDataModal'
import button_loader from '../../../../assets/button_loader.gif'

function Edit(props) {
    //FormData
               const [formData,setFormData] = useState({
                department_ids: '',
                service_name: '',
                service_code: '',
                service_color: '',
                is_parent: '',
                parent_service_id: '',
                status: ''
               })
           
               const [errors,setErrors] = useState({})
    
              
                           //Prefilling data
                           useEffect(()=>{
                              getData()
                           },[])
                           
                           const auth_token = useSelector((state)=>state.crm_authData.token)
                           const getData = async() =>
                           {
                              try
                          {
                            
                            const res_data = await GetServiceList(auth_token,reg_id)
              
                            if(res_data.status === '1')
                            {
                              const data_arr = res_data.data.filter((val)=>val.id === props.dept_id)
                              //console.log('dept_id_data:',data_arr)
                              const data = data_arr[0]
                              setFormData({
                                department_ids: data.department_ids !== 'undefined' && data.department_ids !== null ? 
                                                data.department_ids : '',//For now no multi select
                                service_name: data.service_name !== 'undefined' && data.service_name !== null ? data.service_name : '',
                                service_code: data.service_code !== 'undefined' && data.service_code !== null ? data.service_code : '',
                                service_color: data.service_color !== 'undefined' && data.service_color !== null ? data.service_color : '',
                                is_parent: data.is_parent !== 'undefined' && data.is_parent !== null ? 
                                           data.is_parent === 1 ? 'yes' : 'no' : '',
                                parent_service_id: data.parent_service_id !== 'undefined' && data.parent_service_id !== null ? 
                                data.is_parent === 1 ? '' : data.parent_service_id : '',
                                status: data.status !== 'undefined' && data.status !== null ? data.status : ''
                              })
                            }
                          }
                          catch(error)
                          {
                              console.error('Application errors:',error)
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
                  const regex = /^[#a-zA-Z0-9]*$/; //color regex
                  
                  if(name === 'service_color')
                    {
                      if(regex.test(value))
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
                    // else if(name === 'is_parent')
                    // {
                    //   if(value === 'yes')
                    //   {
                    //   setFormData({
                    //     ...formData,
                    //     is_parent: value,
                    //     parent_service_id: ''
                    //   })
                    //   }
                    //   else
                    //   {
                    //     newData[name] = value;
                    //     setFormData(newData)
                    //   }
                    // }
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
                      department_ids: formData.department_ids,
                      service_name: formData.service_name,
                      service_code: formData.service_code,
                      service_color: formData.service_color,
                      is_parent: formData.is_parent === 'yes' ? 1 : 0,
                      parent_service_id: formData.is_parent === 'yes' ? 
                                         0 : formData.parent_service_id, //Doubt what to pass when is_parent is yes
                      is_top: 0,
                      status: formData.status
                    }
                    //console.log('res_body_edit:',res_body)
                    const response = await fetch(`${process.env.REACT_APP_BASE_URL}services/edit/${props.dept_id}`,{
                        method: 'PUT',
                        headers: {
                          'Content-Type' : 'application/json',
                          'x-auth-token' : auth_token
                        },
                        body: JSON.stringify(res_body)
                      })
        
                      const res_data = await response.json()
                     // console.log('res_data_edit:',res_data)
                      if(res_data.status === '1')
                      {
                        setFormData({
                          department_ids: '',
                          service_name: '',
                          service_code: '',
                          service_color: '',
                          is_parent: '',
                          parent_service_id: '',
                          status: ''
                         })
                          setSave_check(false)
                         props.setToast_show(true)
                         props.setApi_del_msg(res_data.message)
                         props.setColor('green')
                      props.onHide()
                      }
                      else
                      {
                         setSave_check(false)
                        props.setToast_show(true)
                         props.setApi_del_msg(res_data.error)
                         props.setColor('green')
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
                 department_ids,
                 service_name,
                 service_code,
                 service_color,
                 is_parent,
                 parent_service_id,
                 status
                } = {...formData}
        
                const newErrors = {}
        
                if(department_ids === '') {newErrors.department_ids = 'Please select the department name'}
       
                if(service_name === '') {newErrors.service_name = 'Please enter the service name'}
       
                if(service_code === '') {newErrors.service_code = 'Please enter service code'}
 
                if(service_color === '') {newErrors.service_color = 'Please enter service color'}
 
                if(is_parent === '') {newErrors.is_parent = 'Please select above option'}
 
                if(is_parent === 'no' && parent_service_id === '') 
                 {newErrors.parent_service_id = 'Please select sub service'}
       
                if(status === '') {newErrors.status = 'Please select the status'}
 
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
      //Status
      const status_arr = AddStatusCRM

      //Department
        const dept_arr = useGetDepartments()
      
        //Service
        const service_arr = useGetServices()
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
                Edit Service
                </p>
    
                <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
              
          </Modal.Header>
          <Modal.Body>
    {/* Department */}
    <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Department <span>*</span>
            </Form.Label>
            <Form.Select name='department_ids'
                         className={styles.add_form_input}
                         value={formData.department_ids}
                         style={{ color: formData.department_ids === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.department_ids === "" ? "13px" : "16px",
                          fontWeight: formData.department_ids === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.department_ids}>
                        <option value='' disabled>Select</option>
                        {
                          ((dept_arr.length !== 0) &&
                    (dept_arr.filter((val)=>val.status !== 0).length !==0 )) ?
                          dept_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                            return <option value={val.id} key={index}>{val.department_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.department_ids}
            </Form.Control.Feedback>
          </Form.Group>

       {/* Service Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='service_name'
                          placeholder='Enter Service Name'
                          className={styles.add_form_input}
                          value={formData.service_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.service_name}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Service Code	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Code	 <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='service_code'
                          placeholder='Enter Service Code'
                          className={styles.add_form_input}
                          value={formData.service_code}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_code}/>
            <Form.Control.Feedback type='invalid'>
                {errors.service_code}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Service Color	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Color	 <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='service_color'
                          placeholder='Enter Service Color'
                          className={styles.add_form_input}
                          value={formData.service_color}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_color}/>
            <Form.Control.Feedback type='invalid'>
                {errors.service_color}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Is Parent */}
          <Form.Group className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
           Is this service a parent service?
          </Form.Label>

            <div className={styles.master_serv_main_div}>
            <Form.Check 
                     type='radio'
                     name='is_parent'
                     value='yes'
                     label='Yes'
                     checked={formData.is_parent === 'yes'}
                     onChange={(e)=>handleChange(e)}
            />
           
            <Form.Check 
                     type='radio'
                     name='is_parent'
                     value='no'
                     label='No'
                     checked={formData.is_parent === 'no'}
                     onChange={(e)=>handleChange(e)}
            />
            </div>
            {
          errors.is_parent !== '' &&
          <p className='error_form_msg'>
            {errors.is_parent}
          </p>
       } 
       </Form.Group>

            {
              formData.is_parent === 'no' &&
              <Form.Group className={`${styles.add_form_grp} ${styles.master_serv_sub_serv_grp}`}>
              <Form.Label className={styles.add_form_label}>
              Parent Service <span>*</span>
              </Form.Label>
              <Form.Select name='parent_service_id'
                           className={styles.add_form_input}
                           value={formData.parent_service_id}
                           style={{ color: formData.parent_service_id === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.parent_service_id === "" ? "13px" : "16px",
                            fontWeight: formData.parent_service_id === "" ? "300px" : "400", }} 
                            onChange={(e)=> handleChange(e)}
                            isInvalid={!!errors.parent_service_id}>
                          <option value='' disabled>Select</option>
                          {
                            service_arr.length !== 0 ?
                            service_arr.map((val,index)=>{
                              return <option value={val.id} key={index}>{val.service_name}</option>
                            })
                            :
                            <option value='' disabled>0 Data</option>
                          }
              </Form.Select>
              <Form.Control.Feedback type='invalid'>
                  {errors.parent_service_id}
              </Form.Control.Feedback>
            </Form.Group>
            }

           {/* Status */}
          <Form.Group className={styles.add_form_grp}
                      style={{
                        marginTop:  formData.is_parent === 'no' ? '0px' : '-10px'
                      }}>
            <Form.Label className={styles.add_form_label}>
            Status <span>*</span>
            </Form.Label>
            <Form.Select name='status'
                         className={styles.add_form_input}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.status === "" ? "13px" : "16px",
                          fontWeight: formData.status === "" ? "300px" : "400", }} 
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
                                  <ClearEditFormDataModal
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

export default Edit
