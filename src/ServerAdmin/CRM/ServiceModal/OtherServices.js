import React, { useEffect, useState } from 'react'
import useGetServices from '../../../CustomHooks/useGetServices';
import { AddPayScale } from '../../../CommonData/AddPayScale';

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'

import { Col, Form, Row } from 'react-bootstrap';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import { useSelector } from 'react-redux';
import ClearOtherServicesDataModal from './ClearOtherServicesDataModal';

function OtherServices({props}) {
    //Get PayScale
        const pay_cycle_arr = AddPayScale
        //Add service
        const [errors,setErrors] = useState({
            service_info: [
                {
                    service_name: "",
                    sub_service_id: '',
                    pay_cycle: "",
                    starting_date: "",
                    end_date: '',
                    timelines: "",
                    cost: "",
                    assigned_to: ""
                }
            ]
        })
        
        const [localServiceInfo, setLocalServiceInfo] = useState({
            service_info: [
                {
                    service_name: props.formData.services,
                    sub_service_id: '',
                    sub_service_arr: [],
                    pay_cycle: "",
                    starting_date: "",
                    end_date: '',
                    timelines: "",
                    cost: "",
                    assigned_to: ""
                }
            ]
        });

        useEffect(()=>{
          getSubService(props.formData.services,0)
        },[])

        const getSubService = async(id,index_val) =>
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
            if(res_data.status === '1')
            {
              //setSub_service(res_data.data)
              setLocalServiceInfo((prevData)=>({
                ...prevData,
                service_info: prevData.service_info.map((form_val,index)=>
                  index_val === index ? 
                    {...form_val,
                     service_id: props.formData.services,
                     sub_service_arr: res_data.data,} : form_val
                )
                }))
            }
            else
            {
              //setSub_service([])
            }
          }
          catch(error)
          {
              console.error('Application errors:',error)
          }
        }

        const add_fun = () =>
        {
        // // Get all service_name values from arr
        //  const selectedIds = localServiceInfo.service_info.map(item => item.service_name);

        //  // Filter service_arr to remove items with id in selectedIds
        //   const filteredServices = service_arr.filter(service => !selectedIds.includes(service.id));
        //   setService_arr(filteredServices)
            
                setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: [
                        ...prevData.service_info,
                        {
                            service_name: "",
                            sub_service_arr: [],
                            sub_service_id: '',
                            pay_cycle: "",
                            starting_date: "",
                            end_date: '',
                            timelines: "",
                            cost: "",
                            assigned_to: ""
                        }
                    ]
                   }))
             //Because error need to be set for the index also
           setErrors((prevErrors) => ({
            ...prevErrors,
            service_info: [
                ...prevErrors.service_info,
                {
                    service_name: "",
                    sub_service_id: '',
                    pay_cycle: "",
                    starting_date: "",
                    end_date: '',
                    timelines: "",
                    cost: "",
                    assigned_to: ""
                }
            ]
        }));

        }
    
        //OnChange
        //Sub Services
        const [clear_check,setClear_check] = useState(true)
        const handleChange_multiForms = async(e,id) =>
            {
              
               const {name,value} = e.target
               setClear_check(value !== '' ? false : true)
               const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
        
                if(urlPattern.test(value))
                {
                  setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.map((form_val,index)=>
                        id === index ? 
                        {...form_val,
                         [name]: ''
                        } : form_val
                    )
                    }))
                }
                else
                {
                if(name === 'cost')
                    {
                        if(value === '')
                            {
                                setLocalServiceInfo((prevData)=>({
                                    ...prevData,
                                    service_info: prevData.service_info.map((form_val,index)=>
                                        id === index ? 
                                        {...form_val,[name]: ''} : form_val
                                    )
                                    }))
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
                                setLocalServiceInfo((prevData)=>({
                                    ...prevData,
                                    service_info: prevData.service_info.map((form_val,index)=>
                                        id === index ? 
                                       {...form_val,
                                        service_id: props.formData.services,
                                        [name]: `₹${numericValue}`} : form_val
                                    )
                                    }))
                              }
                
                            }
                    }
                else if(name === 'timelines')
                {
                  const numericValue = e.target.value.replace(/[^0-9]/g, "");
                  setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.map((form_val,index)=>
                        id === index ? 
                        {...form_val,
                         service_id: props.formData.services,
                         [name]: numericValue} : form_val
                    )
                    }))
                }
                else if(name === 'service_name')
                {
                  setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.map((form_val,index)=>
                        id === index ? 
                        {...form_val,
                         service_id: props.formData.services,
                         sub_service_id: '', //Since on change of the service the sub service shouldn't show first value selected
                         [name]: value} : form_val
                    )
                    }))
                  getSubService(value,id)
                }
                else if(name === 'sub_service_id') //This is needed to print the sub service name in the tble of add client
                {
                  const sub_service_name = localServiceInfo.service_info[id].sub_service_arr.filter((val)=>val.id === parseInt(value))
                  
                  setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.map((form_val,index)=>
                        id === index ? 
                        {...form_val,
                         service_id: props.formData.services,
                         sub_service_name: sub_service_name ? sub_service_name[0].service_name : '',
                         [name]: value} : form_val
                    )
                    }))

                    
                }
                else if(name === 'starting_date')
        {
          if(errors.service_info[id].end_date !== '')
          {
            setErrors((prevData) => ({
                        ...prevData,
                        service_info: prevData.service_info.map((form_val, index) =>
                            id === index ? { ...form_val, end_date: '' } : form_val
                        )
                    }));
          }
            setLocalServiceInfo((prevData)=>({
                       ...prevData,
                       service_info: prevData.service_info.map((form_val,index)=>
                           id === index ? 
                           {...form_val,
                            service_id: props.formData.services,
                            [name]: value} : form_val
                       )
                       }))
        }
        else if(name === 'end_date')
        {
          
          if(errors.service_info[id].starting_date !== '')
          {
             setErrors((prevData) => ({
                        ...prevData,
                        service_info: prevData.service_info.map((form_val, index) =>
                            id === index ? { ...form_val, starting_date: '' } : form_val
                        )
                    }));
          }
          setLocalServiceInfo((prevData)=>({
                       ...prevData,
                       service_info: prevData.service_info.map((form_val,index)=>
                           id === index ? 
                           {...form_val,
                            service_id: props.formData.services,
                            [name]: value} : form_val
                       )
                       }))
        }
                else
                {
                        setLocalServiceInfo((prevData)=>({
                       ...prevData,
                       service_info: prevData.service_info.map((form_val,index)=>
                           id === index ? 
                           {...form_val,
                            service_id: props.formData.services,
                            [name]: value} : form_val
                       )
                       }))
                }
                  }
        
                     //Clearing the errors
                 if (errors.service_info && errors.service_info[id]?.[name]) {
                    setErrors((prevData) => ({
                        ...prevData,
                        service_info: prevData.service_info.map((form_val, index) =>
                            id === index ? { ...form_val, [name]: '' } : form_val
                        )
                    }));
                }
               
            }
        
        //Cancel Form
       const cancel_form_fun = (id) =>
        {
            if(localServiceInfo.service_info.length !== 1)
            {
                setLocalServiceInfo((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.filter((val,index)=>index!==id)
                  }))

                  setErrors((prevData)=>({
                    ...prevData,
                    service_info: prevData.service_info.filter((val,index)=>index!==id)
                  }))

            }
        }
        // End of Form
    
        // Save
        const save_fun = () =>
        {
            if (validateForm()) //If returning true than submits
            {
                //Setting in hosting array
                props.setFormData((prevData) => {
                    // ...prevData,
                    // service_info: [
                    //     ...prevData.service_info,
                    //     ...localServiceInfo.service_info //spread operator to unpack the array of object
                    // ]

                     const updatedData = {
        ...prevData,
        service_info: [
                        ...prevData.service_info,
                        ...localServiceInfo.service_info //spread operator to unpack the array of object
                    ]
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));

      return updatedData;
                  });
                
                
                //props.setService_save(true)
                setLocalServiceInfo({
                  service_info: []
                })
                setErrors({
                  service_info:[]
                })
                  props.onHide()
            } 
        }
    
        const validateForm = () => {
            const newErrors = {
                service_info: localServiceInfo.service_info.map((service) => ({
                    service_name: service.service_name ? '' : 'Service is required',
                    sub_service_id: service.sub_service_id ? '' : 'Sub Service is required',
                    timelines: service.timelines ? '' : 'Timelines is required',
                    pay_cycle: service.pay_cycle ? '' : 'Pay cycle is required',
                    starting_date: ((service.starting_date !== '') && (service.end_date !== '') && (service.starting_date > service.end_date)) ?
                                  "Start date cannot be a date after end date.Choose valid start date"
                                  : '',
                    end_date: ((service.end_date !== '') && (service.starting_date !== '') && (service.starting_date === service.end_date)) ?
                                'Start and End date cannot be same.Choose different end date' : '',
                    cost: service.cost === '' || service.cost === '.' || service.cost === '₹.' || service.cost === '₹'
                          ? 'Cost is required' : '',
                    assigned_to: service.assigned_to ? '' : 'Assigned to is required'
                })),
            };
        
            setErrors(newErrors);
        
            // Check if there are no errors
            return Object.values(newErrors).every( //every returns tru if the conditon are met condition is value === ''
                (value) =>
                    value === '' || // For single fields it checks that there is no error meaning the value is ''
                    (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                        Object.values(item).every((val) => val === '')
                    )) // For arrays like coordination_info and service_info
            );
        };
    
        //Cancel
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
    
    
        //Service
        const service_arr_data = useGetServices()
        const [service_arr,setService_arr] = useState([])
        useEffect(()=>{
              if(service_arr_data.length !== 0)
              {
                const filter_data = service_arr_data.filter((val)=>val.is_parent === 1)
               // console.log('filter_data:',filter_data)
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
      {/* Form */}
              <div className='mt-4'>
              {   
                  localServiceInfo.service_info.length !== 0 &&
                  localServiceInfo.service_info.map((val_ser,ser_index)=>{
                                return <Row key={ser_index}>
                                <Col lg={11}>
                            <div className={styles.other_service_form_div}>
                            <div>
                            <Form.Group className={styles.add_form_grp}>
                                <Form.Label className={styles.add_form_label}>
                                Service <span>*</span>
                                </Form.Label>
                                <Form.Select name='service_name'
                                              className={styles.add_form_input}
                                              value={val_ser.service_name}
                                              style={{ color: val_ser.service_name === "" ? "#CBCBCB" : "#000000",
                                                      fontSize: val_ser.service_name === "" ? "13px" : "16px",
                                                      fontWeight: val_ser.service_name === "" ? "300px" : "400"}} 
                                                      onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                                      isInvalid={!!errors.service_info[ser_index].service_name}
                                                  >
                                                      <option value='' disabled>Select</option>
                                                      {
                                                          ((service_arr.length !== 0)&&
                                                        (service_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                                                          // service_arr.filter((val)=>val.id !== 4).map((val,index)=>{
                                                          //   const selectedIds = localServiceInfo.service_info
                                                          //   .filter((_, idx) => idx !== ser_index) //excluding the current row
                                                          //   .map(item => parseInt(item.service_name));//getting service name
                                                  
                                                          // const isDisabled = selectedIds.includes(val.id);//disabling the option if val.id of service_arr is there in selectedIds
                                                           service_arr.filter((val)=>val.status !== 0).filter((val)=>val.id !== 4).map((val,index)=>{
                                                          return <option value={val.id} key={index}>
                                                                           {val.service_name}
                                                                    </option>
                                                          })
                                                          :
                                                          <option value='' disabled>0 Data</option>
                                                      }
                                                        
                                            </Form.Select>
                                <Form.Control.Feedback type='invalid'>
                                        {errors.service_info[ser_index].service_name}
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
                                             value={val_ser.sub_service_id}
                                             style={{ color: val_ser.sub_service_id === "" ? "#CBCBCB" : "#000000",
                                              fontSize: val_ser.sub_service_id === "" ? "13px" : "16px",
                                              fontWeight: val_ser.sub_service_id === "" ? "300px" : "400", }}
                                             onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                            isInvalid={!!errors.service_info[ser_index].sub_service_id}
                                              >
                                            <option value='' disabled>Select</option>
                                            {
                                              localServiceInfo.service_info[ser_index].sub_service_arr.length !== 0 ?
                                              localServiceInfo.service_info[ser_index].sub_service_arr.map((val,index)=>{
                                                return <option value={val.id} key={index}>{val.service_name}</option>
                                              })
                                              :
                                              <option value='' disabled>0 Data</option>
                                            }
                                </Form.Select>
                                <Form.Control.Feedback type='invalid'>
                                        {errors.service_info[ser_index].sub_service_id}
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
                                             value={val_ser.pay_cycle}
                                             style={{ color: val_ser.pay_cycle === "" ? "#CBCBCB" : "#000000",
                                              fontSize: val_ser.pay_cycle === "" ? "13px" : "16px",
                                              fontWeight: val_ser.pay_cycle === "" ? "300px" : "400", }}
                                             onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                            isInvalid={!!errors.service_info[ser_index].pay_cycle}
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
                                        {errors.service_info[ser_index].pay_cycle}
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
                                              value={val_ser.starting_date}
                                              style={{ color: val_ser.starting_date === "" ? "#CBCBCB" : "#000000",
                                                fontSize: val_ser.starting_date === "" ? "13px" : "16px",
                                                fontWeight: val_ser.starting_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                              onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                             isInvalid={!!errors.service_info[ser_index].starting_date}/>
                                    <Form.Control.Feedback type='invalid'>
                                        {errors.service_info[ser_index].starting_date}
                                    </Form.Control.Feedback>
                              </Form.Group>
                              </div>

                              <div>
                              <Form.Group className={styles.add_form_grp}>
                                <Form.Label className={styles.add_form_label}>
                                End Date
                                </Form.Label>
                                <Form.Control type='date'
                                               min={val_ser.starting_date !== '' ? 
                                                    new Date(val_ser.starting_date).toISOString().split("T")[0] :
                                                    new Date().toISOString().split("T")[0]}
                                              name='end_date'
                                              className={styles.add_form_input}
                                              value={val_ser.end_date}
                                              style={{ color: val_ser.end_date === "" ? "#CBCBCB" : "#000000",
                                                fontSize: val_ser.end_date === "" ? "13px" : "16px",
                                                fontWeight: val_ser.end_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                              onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                             isInvalid={!!errors.service_info[ser_index].end_date}/>
                                    <Form.Control.Feedback type='invalid'>
                                        {errors.service_info[ser_index].end_date}
                                    </Form.Control.Feedback>
                              </Form.Group>
                              </div>
                             
                              <div>
                                  <Form.Group className={styles.add_form_grp}>
                                    <Form.Label className={styles.add_form_label}>
                                    Timelines (in days) <span>*</span>
                                    </Form.Label>
                                    <Form.Control type='text'
                                                  name='timelines'
                                                  placeholder='Enter Timelines'
                                                  className={styles.add_form_input}
                                                  value={val_ser.timelines}
                                                  onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                                 isInvalid={!!errors.service_info[ser_index].timelines}/>
                                        <Form.Control.Feedback type='invalid'>
                                            {errors.service_info[ser_index].timelines}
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
                                              value={val_ser.cost}
                                              onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                             isInvalid={!!errors.service_info[ser_index].cost}/>
                                    <Form.Control.Feedback type='invalid'>
                                        {errors.service_info[ser_index].cost}
                                    </Form.Control.Feedback>
                              </Form.Group>
                              </div>

                              {/* Assigned To */}
                              <div>
                                <Form.Group className={styles.add_form_grp}>
                                <Form.Label className={styles.add_form_label}>
                                Assigned to <span>*</span>
                                </Form.Label>
                                <Form.Select name='assigned_to'
                                             className={styles.add_form_input}
                                             value={val_ser.assigned_to}
                                             style={{ color: val_ser.assigned_to === "" ? "#CBCBCB" : "#000000",
                                              fontSize: val_ser.assigned_to === "" ? "13px" : "16px",
                                              fontWeight: val_ser.assigned_to === "" ? "300px" : "400", }}
                                             onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                            isInvalid={!!errors.service_info[ser_index].assigned_to}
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
                                        {errors.service_info[ser_index].assigned_to}
                                    </Form.Control.Feedback>
                              </Form.Group>
                              </div>
                            </div>
                                </Col>
                    
                                <Col lg={1} className='d-flex align-items-center ps-lg-0'>
                                <div className={`${styles.add_cancel_btn_main_div} mt-3`}>
                        <button className={styles.cross_btn} onClick={()=>cancel_form_fun(ser_index)}>
                           X
                        </button>
                      <div className={styles.add_cancel_btn_text_div}>
                          Remove
                      </div>
                      </div>
                                </Col>
                            </Row>
                            })
              }

               <div className={styles.add_multiform_btn_main_div}>
                      <button className={`${styles.cross_btn} w-auto mb-4 mt-0`}
                              onClick={()=>add_fun()}>
                          + Add
                      </button>
                      </div>
              </div>
              {/* End of Form */}
      
              <div className={styles.service_add_btn_main_div}>
              <button className={`${styles.service_save_btn} tbl_add_btn`} 
                      onClick={(e)=>save_fun(e)}
                      >
                 Save
              </button>
      
              <button className={styles.service_close_btn} 
                      onClick={()=>cancel_fun()}
                      >
                 Close
              </button>
              </div>

      {
        close_modal &&
        <ClearOtherServicesDataModal
        show={close_modal}
        onHide={()=>setClose_modal(false)}
        setFormData={props.setFormData}
        setLocalServiceInfo={setLocalServiceInfo}
        setErrors={setErrors}
        add_editOnHide={()=>props.onHide()}
        setClear_check={setClear_check}/>
      }

              {/* {console.log('localServiceInfo.service_info',localServiceInfo.service_info)} */}
    </>
  )
}

export default OtherServices
