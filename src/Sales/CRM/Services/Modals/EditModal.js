import React, { useEffect } from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import useGetClients from '../../../../CustomHooks/useGetClients';
import { useSelector } from 'react-redux';
import useGetServices from '../../../../CustomHooks/useGetServices';
import useGetSubServices from '../../../../CustomHooks/useGetSubServices';
import { AddPayScale } from '../../../../CommonData/AddPayScale';
import { GetServiceList } from '../GetServiceList';

function EditModal(props) {
    //FormData
             const [formData,setFormData] = useState({
                client_id:'',
                service_name: '',
                sub_service_id: '',
                pay_cycle: "",
                starting_date: "",
                timelines: "",
                cost: ""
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
              
              const res_data = await GetServiceList(auth_token)

              if(res_data.status === '1')
              {
                const data_arr = res_data.data.filter((val)=>val.id === props.service_id)
                //console.log('service_id_data:',data_arr)
                const data = data_arr[0]
                setFormData({
                    client_id: data.client_id !== 'undefined' && data.client_id !== null ? data.client_id : '',
                    //Uncomment once service id is coming from the api
                    //service_name: data.service_name !== 'undefined' && data.service_name !== null ? data.service_name : '',
                    service_name: '',//Remove this once service is coming from the api
                    //Uncomment once sub service id is coming from the api
                    //sub_service_id: data.service_name !== 'undefined' && data.service_name !== null ? data.service_name : '',
                    sub_service_id: '',//Remove this once sub service is coming from the api
                    pay_cycle: data.pay_cycle !== 'undefined' && data.pay_cycle !== null ? data.pay_cycle : '',
                    starting_date: data.starting_date !== 'undefined' && data.starting_date !== null ? data.starting_date : '',
                    timelines: data.timelines !== 'undefined' && data.timelines !== null ? data.timelines : '',
                    cost: data.cost !== 'undefined' && data.cost !== null ? `₹${data.cost}` : '',
                })
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }
             }
         
             // OnChange
             const handleChange = (e) =>
             {
              setApi_msg('')
                const {name,value} = e.target
                const newData = {...formData}
                if(name === 'cost')
                    {
                        if(value === '')
                            {
                                //newData[name] = '';
                                setFormData({
                                   ...formData,
                                   [name]: ''
                                })
                              return
                            }
                            else
                            {
                              const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                              if ((numericValue.match(/\./g) || []).length > 1) {
                                e.target.value = ''
                                return; // Prevent the change if there's more than one dot
                              }
                              else
                              {
                                //newData[name] = numericValue;
                                setFormData({
                                   ...formData,
                                   [name]: `₹${numericValue}`
                                })
                              }
                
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
              const [api_msg,setApi_msg] = useState('')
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
                    client_id:formData.client_id,
                    service_name: formData.service_name,
                    sub_service_id: formData.sub_service_id,
                    pay_cycle: formData.pay_cycle,
                    starting_date: formData.starting_date,
                    timelines: formData.timelines,
                    cost: formData.cost.replace('₹','')
                  }
                  //console.log('res_body:',res_body)
                  const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/edit/${props.service_id}`,{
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
                        client_id:'',
                        service_name: '',
                        sub_service_id: '',
                        pay_cycle: "",
                        starting_date: "",
                        timelines: "",
                        cost: ""
                     })
           
                  props.onHide()
                  }
                  else
                  {
                    setApi_msg('Something went wrong!!')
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
                    client_id,
                    service_name,
                    sub_service_id,
                    pay_cycle,
                    starting_date,
                    timelines,
                    cost
                 } = {...formData}
         
                 const newErrors = {}
    
         
                 if(client_id === '') {newErrors.client_id = 'Please select the client name'}
        
                 if(service_name === '') {newErrors.service_name = 'Please select the service name'}
        
                 if(sub_service_id === '') {newErrors.sub_service_id = 'Please select the sub service'}
        
                 if(pay_cycle === '') {newErrors.pay_cycle = 'Please select the pay cycle'}
                 
                 if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}
    
                 if(timelines === '') {newErrors.timelines = 'Please enter timelines'}
    
                 if(cost === '' || cost === '.' || 
                    cost === '₹.' || cost === '₹')
                {newErrors.cost = 'Please enter the cost'}
    
                 return newErrors
         
             }
         
             //Close
             const close_fun = () => 
             {setApi_msg('')
                 setFormData({
                    client_id:'',
                    service_name: '',
                    sub_service_id: '',
                    pay_cycle: "",
                    starting_date: "",
                    timelines: "",
                    cost: ""
                 })
         
                 setErrors({
                    client_id:'',
                    service_name: '',
                    sub_service_id: '',
                    pay_cycle: "",
                    starting_date: "",
                    timelines: "",
                    cost: ""
                 })
                 props.onHide()
             }
    
        //Clients
        const client_arr = useGetClients()
    
        //Service
        const servcie_arr = useGetServices()

        //Sub Service
        const sub_service_arr = useGetSubServices()

        //Pay Cycle
        const pay_cycle_arr = AddPayScale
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
        
          {/* name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client Name <span>*</span>
            </Form.Label>
            <Form.Select name='client_id'
                         className={styles.add_form_input}
                         value={formData.client_id}
                         style={{ color: formData.client_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.client_id === "" ? "13px" : "16px",
                          fontWeight: formData.client_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client_id}>
                        <option value='' disabled>Select</option>
                        {
                          client_arr.length !== 0 &&
                          client_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.company_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.client_id}
            </Form.Control.Feedback>
          </Form.Group>

           {/* service */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Name <span>*</span>
            </Form.Label>
            <Form.Select name='service_name'
                         className={styles.add_form_input}
                         value={formData.service_name}
                         style={{ color: formData.service_name === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.service_name === "" ? "13px" : "16px",
                          fontWeight: formData.service_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_name}>
                        <option value='' disabled>Select</option>
                        {
                          servcie_arr.length !== 0 &&
                          servcie_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.service_name}
            </Form.Control.Feedback>
          </Form.Group>
       
        {/* Sub Services */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Sub Services <span>*</span>
            </Form.Label>
            <Form.Select name='sub_service_id'
                         className={styles.add_form_input}
                         value={formData.sub_service_id}
                         style={{ color: formData.sub_service_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.sub_service_id === "" ? "13px" : "16px",
                          fontWeight: formData.sub_service_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.sub_service_id}>
                        <option value='' disabled>Select</option>
                        {
                          sub_service_arr.length !== 0 &&
                          sub_service_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.sub_service_id}
            </Form.Control.Feedback>
          </Form.Group>
         
         {/* Pay Cycle */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Pay Cycle <span>*</span>
            </Form.Label>
            <Form.Select name='pay_cycle'
                         className={styles.add_form_input}
                         value={formData.pay_cycle}
                         style={{ color: formData.pay_cycle === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.pay_cycle === "" ? "13px" : "16px",
                          fontWeight: formData.pay_cycle === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.pay_cycle}>
                        <option value='' disabled>Select</option>
                        {
                          pay_cycle_arr.length !== 0 &&
                          pay_cycle_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.pay_cycle}
            </Form.Control.Feedback>
          </Form.Group>


            {/* Starting Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Starting Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='starting_date'
                          className={styles.add_form_input}
                          value={formData.starting_date}
                          style={{ color: formData.starting_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.starting_date === "" ? "13px" : "16px",
                            fontWeight: formData.starting_date === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.starting_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.starting_date}
            </Form.Control.Feedback>
          </Form.Group>


          {/* Timelines */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Timelines <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='timelines'
                          placeholder='Enter Timelines'
                          className={styles.add_form_input}
                          value={formData.timelines}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.timelines}/>
            <Form.Control.Feedback type='invalid'>
                {errors.timelines}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Cost */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Cost <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='cost'
                          placeholder='Enter Cost'
                          className={styles.add_form_input}
                          value={formData.cost}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.cost}/>
            <Form.Control.Feedback type='invalid'>
                {errors.cost}
            </Form.Control.Feedback>
          </Form.Group>

          {
          api_msg !== '' &&
          <p className='error_form_msg'>
           {api_msg}
          </p>
        }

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
    </>
  )
}

export default EditModal
