import React, { useEffect, useState } from 'react'
import useGetServices from '../../../CustomHooks/useGetServices';
import { AddPayScale } from '../../../CommonData/AddPayScale';

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'

import { Col, Form, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import ClearEditotherServicesDataModal from './ClearEditotherServicesDataModal';

function OtherServiceEdit({props}) {
     //Get PayScale
            const pay_cycle_arr = AddPayScale
            //Add service
            const [localData,setLocaldata] = useState({
                service_id: '',
                service_name: "",
                sub_service_id: '',
                sub_service_arr: [],
                pay_cycle: "",
                starting_date: "",
                end_date: '',
                timelines: "",
                cost: "",
                assigned_to: ""
                   })
           
                   const [errors,setErrors] = useState({})
                    
                            const getSubService = async(id) =>
                            {
                              try
                              {
                                const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/getSubServices/${id}`,{
                                  method: 'GET',
                                  headers: {
                                      'x-secret-key': process.env.REACT_APP_SECRET_KEY
                                  }
                                })
                    
                                const res_data = await response.json()
                                //console.log('edit_sub_service:',res_data)
                                if(res_data.status === '1')
                                {
                                  //setSub_service(res_data.data)
                                  return res_data.data
                                }
                                else
                                {
                                  //setSub_service([])
                                  return []
                                }
                              }
                              catch(error)
                              {
                                  console.error('Application errors:',error)
                              }
                            }
           
                   useEffect(()=>{
                       if(props.edit_id !== '')
                       {
                           const data = props.formData.service_info.filter((val,index) => index === props.edit_id)
                           //console.log('editdata:',data)
                           //console.log('props.edit_id:',props.edit_id)

                           setLocaldata({
                               service_id: props.edit_service_id,
                               service_name: data[0].service_name,
                               sub_service_id: data[0].sub_service_id,
                               sub_service_arr: data[0].sub_service_arr,//acess the array of sub services
                               pay_cycle: data[0].pay_cycle,
                               starting_date: data[0].starting_date,
                               end_date: data[0].end_date,
                               timelines: data[0].timelines,
                               cost: data[0].cost,
                               assigned_to: data[0].assigned_to
                           })
                           
                       }
                   },[props.edit_id])
           
        
            //OnChange
            const [clear_check,setClear_check] = useState(true)
            const handleChange = async(e) =>
                {
                  
                    const {name,value} = e.target
                    setClear_check(value !== '' ? false : true)
                    const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
             
                     if(urlPattern.test(value))
                     {
                       setLocaldata({
                        ...localData,
                        [name]: ''
                       })
                     }
                     else
                     {
                     if(name === 'cost')
                         {
                             if(value === '')
                                 {
                                    setLocaldata({
                                        ...localData,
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
                                    setLocaldata({
                                        ...localData,
                                        service_id: props.edit_service_id,
                                        [name]: `₹${numericValue}`
                                       })
                                   }
                     
                                 }
                         }
                         else if(name === 'timelines')
                          {
                            const numericValue = e.target.value.replace(/[^0-9]/g, "");
                            setLocaldata({
                              ...localData,
                              service_id: props.edit_service_id,
                              [name]: numericValue
                             })
                          }
                         else if(name === 'service_name')
                          {
                            const sub_ser_arr = await getSubService(value)
                            setLocaldata({
                              ...localData,
                              service_id: props.edit_service_id,
                              [name]: value,
                              sub_service_arr: sub_ser_arr,
                              sub_service_id: '', //Since on change of the service the sub service shouldn't show first value selected
                             })
                            
                          }
                          else if(name === 'sub_service_id') //This is needed to print the sub service name in the tble of add client
                            {
                              const sub_service_name = localData.sub_service_arr.filter((val)=>val.id === parseInt(value))
                              //console.log('sub_service_name[0].service_name:',sub_service_name[0].service_name)
                              setLocaldata({
                                ...localData,
                                service_id: props.edit_service_id,
                                sub_service_name: sub_service_name ? sub_service_name[0].service_name : '',
                                [name]: value
                               })
            
                                
                            }
                           else if(name === 'starting_date')
        {
          if(errors.end_date !== '')
          {
            setErrors({
               ...errors,
               end_date: ''
            })
          }
            setLocaldata({
              ...localData,
              service_id: props.edit_service_id,
                                [name]: value
            })
        }
        else if(name === 'end_date')
        {
          if(errors.starting_date !== '')
          {
            setErrors({
               ...errors,
               starting_date: ''
            })
          }
            setLocaldata({
              ...localData,
              service_id: props.edit_service_id,
                                [name]: value
            })
        }
                         else
                         {
                            setLocaldata({
                                ...localData,
                                service_id: props.edit_service_id,
                                [name]: value
                               })
                         }
                       }
             
                          //Clearing the errors
                      if (!!errors[name]) {
                         setErrors({
                            ...errors,
                            [name]: null
                         });
                     }
                }
            
            //Cancel Form
          const [close_modal,setClose_modal] = useState(false)
                  const cancel_fun = () =>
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
            // End of Form
        
            // Save
            const save_fun = () =>
            {
                const formErrors = validateForm()
            if (Object.keys(formErrors).length > 0) //If returning true than submits
            {
                setErrors(formErrors)
            }
            else
            {
                const update_service = props.formData.service_info.map((val,index) =>
                    index === props.edit_id ?
                   {
                    ...localData
                   }
                   :
                   val
                )
    
                props.setFormData((prev)=>({
                    ...prev,
                    service_info: update_service
                }))
    
                props.onHide()
            } 
                } 
            
        
            const validateForm = () => {
                const {
                    service_name,
                    sub_service_id,
                    pay_cycle,
                    starting_date,
                    end_date,
                    timelines,
                    cost,
                    assigned_to
                } = localData
         
                const newErrors = {}
         
                if(localData.service_name === '')
                {
                 newErrors.service_name = 'Please select service'
                }
    
                if(localData.sub_service_id === '')
                {
                 newErrors.sub_service_id = 'Please select sub service'
                }
         
                if(pay_cycle === '')
                {
                 newErrors.pay_cycle = 'Please select pay cycle'
                }
         
                
                if((starting_date !== '') && (end_date !== '') && (starting_date > end_date))
                {
                  newErrors.starting_date = 'Start date cannot be a date after end date.Choose valid start date'
                }
                

                if((end_date !== '') && (starting_date !== '') && (starting_date === end_date))
                {
                 newErrors.end_date = 'Start and End date cannot be same.Choose different end date'
                }
                
                if(timelines === '')
                {
                 newErrors.timelines = 'Please enter timeline'
                }
    
                if(cost === '' || cost === '.' || cost === '₹.' || cost === '₹')
                {
                 newErrors.cost = 'Please enter cost'
                }
                
                if(assigned_to === '')
                {
                  newErrors.assigned_to = 'Please select assigned to'
                }
                return newErrors
             };
            
            //Service
            const service_arr_data = useGetServices()
        const [service_arr,setService_arr] = useState([])
        useEffect(()=>{
              if(service_arr_data.length !== 0)
              {
                const filter_data = service_arr_data.filter((val)=>val.is_parent === 1)
                //console.log('filter_data:',filter_data)
                setService_arr(filter_data)
              }
            },[service_arr_data])

            
   //List of users
                  const [user,setUser] = useState([])
                  useEffect(()=>{
                    getUser()
                  },[])
  
                const auth_token = useSelector((state)=>state.crm_authData.token)
                  const getUser = async() =>
                  {
                       try
                              {
                                const res_data = await GetUserList(auth_token);
                                //console.log('user list:',res_data)
                                if(res_data.status === '1')
                                {
                                  setUser(res_data.data)
                                }
                                else 
                                {
                                  setUser([])
                                }
                              }
                              catch(error)
                              {
                                 console.error('API error:',error)
                              }
                  }    
  return (
    <>
       <div className={styles.other_service_form_div}>
                                  <div>
                                  <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Service <span>*</span>
                                      </Form.Label>
                                      <Form.Select name='service_name'
                                                    className={styles.add_form_input}
                                                    value={localData.service_name}
                                                    style={{ color: localData.service_name === "" ? "#CBCBCB" : "#000000",
                                                            fontSize: localData.service_name === "" ? "13px" : "16px",
                                                            fontWeight: localData.service_name === "" ? "300px" : "400"}} 
                                                            onChange={(e)=> handleChange(e)}
                                                            isInvalid={!!errors.service_name}
                                                        >
                                                            <option value='' disabled>Select</option>
                                                            {
                                                                ((service_arr.length !== 0)&&
                                                              (service_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                                                                service_arr.filter((val)=>val.status !== 0).filter((val)=>val.id !== 4).map((val,index)=>{
                                                                  return <option value={val.id} key={index}>{val.service_name}</option>
                                                                })
                                                                :
                                                                <option value='' disabled>0 Data</option>
                                                            }
                                                              
                                                  </Form.Select>
                                      <Form.Control.Feedback type='invalid'>
                                              {errors.service_name}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>
            
                                    <div>
                                    <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Sub Service <span>*</span>
                                      </Form.Label>
                                      <Form.Select name='sub_service_id'
                                                   className={styles.add_form_input}
                                                   value={localData.sub_service_id}
                                                   style={{ color: localData.sub_service_id === "" ? "#CBCBCB" : "#000000",
                                                    fontSize: localData.sub_service_id === "" ? "13px" : "16px",
                                                    fontWeight: localData.sub_service_id === "" ? "300px" : "400", }}
                                                   onChange={(e)=> handleChange(e)}
                                                  isInvalid={!!errors.sub_service_id}
                                                    >
                                                  <option value='' disabled>Select</option>
                                                  {
                                                    localData.sub_service_arr.length !== 0 ?
                                                    localData.sub_service_arr.map((val,index)=>{
                                                      return <option value={val.id} key={index}>{val.service_name}</option>
                                                    })
                                                    :
                                                    <option value='' disabled>0 Data</option>
                                                  }
                                      </Form.Select>
                                      <Form.Control.Feedback type='invalid'>
                                              {errors.sub_service_id}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>
            
                                     
                                    <div>
                                    <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Pay Cycle <span>*</span>
                                      </Form.Label>
                                      <Form.Select name='pay_cycle'
                                                   className={styles.add_form_input}
                                                   value={localData.pay_cycle}
                                                   style={{ color: localData.pay_cycle === "" ? "#CBCBCB" : "#000000",
                                                    fontSize: localData.pay_cycle === "" ? "13px" : "16px",
                                                    fontWeight: localData.pay_cycle === "" ? "300px" : "400", }}
                                                   onChange={(e)=> handleChange(e)}
                                                  isInvalid={!!errors.pay_cycle}
                                                    >
                                                  <option value='' disabled>Select</option>
                                                  {
                                                    pay_cycle_arr.length !== 0 ?
                                                    pay_cycle_arr.map((val,index)=>{
                                                      return <option value={val.value} key={index}>{val.name}</option>
                                                    })
                                                    :
                                                    <option value='' disabled>0 Data</option>
                                                  }
                                      </Form.Select>
                                      <Form.Control.Feedback type='invalid'>
                                              {errors.pay_cycle}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>
                          
                                    <div>
                                    <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Starting Date
                                      </Form.Label>
                                      <Form.Control type='date'
                                                    //min={new Date().toISOString().split("T")[0]}
                                                    name='starting_date'
                                                    className={styles.add_form_input}
                                                    value={localData.starting_date}
                                                    style={{ color: localData.starting_date === "" ? "#CBCBCB" : "#000000",
                                                      fontSize: localData.starting_date === "" ? "13px" : "16px",
                                                      fontWeight: localData.starting_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                                    onChange={(e)=> handleChange(e)}
                                                   isInvalid={!!errors.starting_date}/>
                                          <Form.Control.Feedback type='invalid'>
                                              {errors.starting_date}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>

                                     <div>
                                    <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      End Date
                                      </Form.Label>
                                      <Form.Control type='date'
                                                    min={localData.starting_date !== '' ? 
                                                          new Date(localData.starting_date).toISOString().split("T")[0] :
                                                         new Date().toISOString().split("T")[0]}
                                                    name='end_date'
                                                    className={styles.add_form_input}
                                                    value={localData.end_date}
                                                    style={{ color: localData.end_date === "" ? "#CBCBCB" : "#000000",
                                                      fontSize: localData.end_date === "" ? "13px" : "16px",
                                                      fontWeight: localData.end_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                                    onChange={(e)=> handleChange(e)}
                                                   isInvalid={!!errors.end_date}/>
                                          <Form.Control.Feedback type='invalid'>
                                              {errors.end_date}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>

                                     
                                   
                                    <div>
                                        <Form.Group className={styles.add_form_grp}>
                                          <Form.Label className={styles.add_form_label}>
                                          Timelines <span>*</span>
                                          </Form.Label>
                                          <Form.Control type='text'
                                                        name='timelines'
                                                        placeholder='Enter Timelines'
                                                        className={styles.add_form_input}
                                                        value={localData.timelines}
                                                        onChange={(e)=> handleChange(e)}
                                                       isInvalid={!!errors.timelines}/>
                                              <Form.Control.Feedback type='invalid'>
                                                  {errors.timelines}
                                              </Form.Control.Feedback>
                                        </Form.Group>
                                        </div>
            
                                    <div>
                                    <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Cost <span>*</span>
                                      </Form.Label>
                                      <Form.Control type='text'
                                                    name='cost'
                                                    placeholder='Enter Cost'
                                                    className={styles.add_form_input}
                                                    value={localData.cost}
                                                    onChange={(e)=> handleChange(e)}
                                                   isInvalid={!!errors.cost}/>
                                          <Form.Control.Feedback type='invalid'>
                                              {errors.cost}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                    </div>

                                     <Form.Group className={styles.add_form_grp}>
                                      <Form.Label className={styles.add_form_label}>
                                      Assigned to <span>*</span>
                                      </Form.Label>
                                      <Form.Select name='assigned_to'
                                                    className={styles.add_form_input}
                                                    value={localData.assigned_to}
                                                    style={{ color: localData.assigned_to === "" ? "#CBCBCB" : "#000000",
                                                            fontSize: localData.assigned_to === "" ? "13px" : "16px",
                                                            fontWeight: localData.assigned_to === "" ? "300px" : "400"}} 
                                                            onChange={(e)=> handleChange(e)}
                                                            isInvalid={!!errors.assigned_to}
                                                        >
                                                            <option value='' disabled>Select</option>
                                                           {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
                                                              
                                                  </Form.Select>
                                      <Form.Control.Feedback type='invalid'>
                                              {errors.assigned_to}
                                          </Form.Control.Feedback>
                                    </Form.Group>
                                  </div>
            <div className={styles.service_add_btn_main_div}>
                          <button className={`${styles.service_save_btn} tbl_add_btn`} 
                                  onClick={(e)=>save_fun(e)}
                                  >
                             Edit
                          </button>
                  
                          <button className={styles.service_close_btn} 
                                  onClick={()=>cancel_fun()}
                                  >
                             Close
                          </button>
                          </div>
 {
        close_modal &&
        <ClearEditotherServicesDataModal
        show={close_modal}
        onHide={()=>setClose_modal(false)}
        setErrors={setErrors}
        add_editOnHide={()=>props.onHide()}
        setClear_check={setClear_check}/>
      }
                          {/* {console.log('localDataEdit',localData)} */}
    </>
  )
}

export default OtherServiceEdit
