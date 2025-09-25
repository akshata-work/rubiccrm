import React, { useEffect } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'


import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { AddPayScale } from '../../../CommonData/AddPayScale';
import GetPackageAPI from '../../../CommonFunctions/GetPackageAPI';
import { useSelector } from 'react-redux';
import useGetServerList from '../../../CustomHooks/useGetServerList';
import useGetServices from '../../../CustomHooks/useGetServices';
import Loader from '../../../CommonComponents/Loader';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import ClearHostingServiceDataModal from './ClearHostingServiceDataModal';

function HostingService({props}) {
     //Token 
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)

    //package data
    useEffect(()=>{
        getFetchData()
    },[])
    
    const [packageData,setPackageData] = useState([])
    const [loading,setLoading] = useState(false)
    const getFetchData = async() =>
    {
        try
             {
               const res_data = await GetPackageAPI(auth_token,reg_id)
               //console.log('res_data_pckage:',res_data)
               if(res_data.status === 1)
               {
                setPackageData(res_data.data)
                setLoading(true)
               }
               else
               {
                setPackageData([])
               }
             }
             catch(error)
             {
              console.error('Api error:',error)
             }
    }
    
    // Form
    
    //Get PayScale
    const pay_cycle_arr = AddPayScale
    //Add service
    const [errors,setErrors] = useState({
        hosting_info: []
    })

    const [add_exist_err,setAdd_exist_err] = useState('')
    const [localServiceInfo, setLocalServiceInfo] = useState({
        hosting_info: []
    });
    const add_fun = (package_id) =>
    {
        //console.log(server_id)
       setAdd_exist_err('')
       //console.log('package_id',package_id)
       //Filtering the package id
       const package_filtered_arr = packageData.filter((val)=>val.id === package_id)
       //console.log('package_filtered_arr',package_filtered_arr)
       const data = package_filtered_arr[0]
       const exist_name = localServiceInfo.hosting_info.length !== 0 ? 
                          localServiceInfo.hosting_info.some((item)=>item.package_id === data.id) ? true : false : false
        //console.log('exist_name',exist_name)

        if(!exist_name)
        {
            setLocalServiceInfo((prevData)=>({
                ...prevData,
                hosting_info: [
                    ...prevData.hosting_info,
                    {
                        service_name: props.formData.services,
                        server_id: data.server_id,
                        package_id: data.id,
                        pay_cycle: '',
                        starting_date: '',
                        end_date: '',
                        timelines: '',
                        cost: data.cost ? `₹${data.cost}` : '',
                        assigned_to: ''
                    }
                ]
               }))
         //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        hosting_info: [
            ...prevErrors.hosting_info,
            {
                service_name: '',
                pay_cycle: '',
                starting_date: '',
                end_date: '',
                timelines: '',
                cost: '',
                assigned_to: ''
            }
        ]
    }));
        }
        else
        {
            setAdd_exist_err('Package already added')
        }

       
    }

    //OnChange
    const [clear_check,setClear_check] = useState(true)
    const handleChange_multiForms = (e,id) =>
        {
          
          setAdd_exist_err(false)
           const {name,value} = e.target
           setClear_check(value !== '' ? false : true)
           const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
    
            if(urlPattern.test(value))
            {
              setLocalServiceInfo((prevData)=>({
                ...prevData,
                hosting_info: prevData.hosting_info.map((form_val,index)=>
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
                                hosting_info: prevData.hosting_info.map((form_val,index)=>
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
                                hosting_info: prevData.hosting_info.map((form_val,index)=>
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
                      hosting_info: prevData.hosting_info.map((form_val,index)=>
                          id === index ? 
                         {...form_val,
                          service_id: props.formData.services,
                          [name]: numericValue} : form_val
                      )
                      }))
                  }
                   else if(name === 'starting_date')
        {
          if(errors.hosting_info[id].end_date !== '')
          {
            setErrors((prevData) => ({
                        ...prevData,
                        hosting_info: prevData.hosting_info.map((form_val, index) =>
                            id === index ? { ...form_val, end_date: '' } : form_val
                        )
                    }));
          }
            setLocalServiceInfo((prevData)=>({
                       ...prevData,
                       hosting_info: prevData.hosting_info.map((form_val,index)=>
                           id === index ? 
                           {...form_val,
                            service_id: props.formData.services,
                            [name]: value} : form_val
                       )
                       }))
        }
        else if(name === 'end_date')
        {
          
          if(errors.hosting_info[id].starting_date !== '')
          {
             setErrors((prevData) => ({
                        ...prevData,
                        hosting_info: prevData.hosting_info.map((form_val, index) =>
                            id === index ? { ...form_val, starting_date: '' } : form_val
                        )
                    }));
          }
          setLocalServiceInfo((prevData)=>({
                       ...prevData,
                       hosting_info: prevData.hosting_info.map((form_val,index)=>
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
                   hosting_info: prevData.hosting_info.map((form_val,index)=>
                       id === index ? 
                       {...form_val,
                        service_id: props.formData.services,
                        [name]: value} : form_val
                   )
                   }))
                }
              }
    
                 //Clearing the errors
             if (errors.hosting_info && errors.hosting_info[id]?.[name]) {
                setErrors((prevData) => ({
                    ...prevData,
                    hosting_info: prevData.hosting_info.map((form_val, index) =>
                        id === index ? { ...form_val, [name]: '' } : form_val
                    )
                }));
            }
           
        }
    
    //Cancel Form
   const cancel_form_fun = (id) =>
    {
         setLocalServiceInfo((prevData)=>({
             ...prevData,
             hosting_info: prevData.hosting_info.filter((val,index)=>index!==id)
           }))

           setErrors((prevData)=>({
            ...prevData,
            hosting_info: prevData.hosting_info.filter((val,index)=>index!==id)
          }))
    }
    // End of Form

    // Save
    const save_fun = () =>
    {
        if (validateForm()) //If returning true than submits
        {
            if(localServiceInfo.hosting_info.length !== 0)
            {
                
            //Setting in hosting array
            props.setFormData((prevData) => {
                // ...prevData,
                // hosting_info: [
                //     ...prevData.hosting_info,
                //     ...localServiceInfo.hosting_info //spread operator to unpack the array of object
                // ]
                const updatedData = {
        ...prevData,
        hosting_info: [
                    ...prevData.hosting_info,
                    ...localServiceInfo.hosting_info //spread operator to unpack the array of object
                ]
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));

      return updatedData;
              });
            
             
            //props.setService_save(true)
              props.onHide()
              setLocalServiceInfo({
                hosting_info: []
              })
              setErrors({
                hosting_info:[]
              })
            }
            else
            {
                setAdd_exist_err('Please select the service')
            }
        } 
    }

    const validateForm = () => {
        const newErrors = {
            hosting_info: localServiceInfo.hosting_info.map((service) => ({
                server_id: service.server_id ? '' : 'Server name is required',
                package_id: service.package_id ? '' : 'Package name is required',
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
                )) // For arrays like coordination_info and hosting_info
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

    //Server name
    const server_arr = useGetServerList()
    const getServer_name = (id) =>
    {
       if(server_arr.length !== 0) 
       {
        const result = server_arr.filter((val)=> val.id === parseInt(id))
        if(result.length !== 0)
          {
              return result[0].name
          }
          else
          {
              return ''
          } 
       }
    }

    //Service
    const service_arr = useGetServices()
    const getServiceName = (id) => 
    {
        if(service_arr.length !== 0)
        {
            const result = service_arr.filter((val)=> val.id === parseInt(id))
            if(result.length !== 0)
              {
                  return result[0].service_name
              }
              else
              {
                  return ''
              } 
        }
    }

   //List of users
                   const [user,setUser] = useState([])
                   useEffect(()=>{
                     getUser()
                   },[])
   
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
    {
        loading ?
        <>
      {/* Service details */}
      {
        packageData.length !== 0 ?
      <div className={styles.service_modal_info_main_div}>
            {
                packageData.length !== 0 &&
                packageData.map((val,index)=>{
                    return <div className={styles.service_modal_info_div} key={index}>
                        <div className='d-flex justify-content-between'>
                         <p className={styles.service_modal_service_name}>
                            {val.package_name !== 'undefined' && val.package_name !== null ? val.package_name : ''}
                         </p>
                         <button className={styles.service_add_btn} 
                                 onClick={()=>add_fun(val.id)}
                                >
                            + Add
                        </button>
                        </div>

                        <p className={styles.service_modal_service_info}>
                           Server: {val.server_id !== 'undefined' && val.server_id !== null ? getServer_name(val.server_id) : ''}
                        </p>

                        <p className={styles.service_modal_service_info}>
                          Space:  {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : ''}
                        </p>

                        <p className={styles.service_modal_service_info}>
                          Cost:  {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : ''}
                        </p>
                      </div>
                })
            }
        </div>
        :
        <NoDataFound/>
      }
        {/* End of service details */}
        {
            add_exist_err !== '' &&
            <p className='error_form_msg mt-4'>
               {add_exist_err}
            </p>
        }
        {/* Form */}
        <div className='mt-4'>
        {   
            localServiceInfo.hosting_info.length !== 0 &&
            localServiceInfo.hosting_info.map((val_ser,ser_index)=>{
                          return <Row key={ser_index}>
                          <Col lg={11}>
                      <div className={styles.hosting_form_div}>
                      <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Service <span>*</span>
                          </Form.Label>
                          <Form.Control name='service_name'
                                        className={styles.add_form_input}
                                        value={getServiceName(val_ser.service_name)}
                                        style={{ pointerEvents: 'none'}}/>
                                                  
                        </Form.Group>
                        </div>

                      <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Server <span>*</span>
                          </Form.Label>
                          <Form.Select name='server_id'
                                       className={styles.add_form_input}
                                       value={val_ser.server_id}
                                       style={{ color: val_ser.server_id === "" ? "#CBCBCB" : "#000000",
                                        fontSize: val_ser.server_id === "" ? "13px" : "16px",
                                        fontWeight: val_ser.server_id === "" ? "300px" : "400", }}
                                       onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                      isInvalid={!!errors.hosting_info[ser_index].server_id}
                                        >
                                      <option value='' disabled>Select</option>
                                      {
                                        server_arr.length !== 0 ?
                                        server_arr.map((val,index)=>{
                                          return <option value={val.id} key={index}>{val.name}</option>
                                        })
                                        :
                                        <option value='' disabled>0 Data</option>
                                      }
                          </Form.Select>
                          <Form.Control.Feedback type='invalid'>
                                  {errors.hosting_info[ser_index].server_id}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </div>

                        <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Package <span>*</span>
                          </Form.Label>
                          <Form.Select name='package_id'
                                       className={styles.add_form_input}
                                       value={val_ser.package_id}
                                       style={{ color: val_ser.package_id === "" ? "#CBCBCB" : "#000000",
                                        fontSize: val_ser.package_id === "" ? "13px" : "16px",
                                        fontWeight: val_ser.package_id === "" ? "300px" : "400", }}
                                       onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                      isInvalid={!!errors.hosting_info[ser_index].package_id}
                                        >
                                      <option value='' disabled>Select</option>
                                      {
                                        packageData.length !== 0 ?
                                        packageData.map((val,index)=>{
                                          return <option value={val.id} key={index}>{val.package_name}</option>
                                        })
                                        :
                                        <option value='' disabled>0 Data</option>
                                      }
                          </Form.Select>
                          <Form.Control.Feedback type='invalid'>
                                  {errors.hosting_info[ser_index].package_id}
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
                                      isInvalid={!!errors.hosting_info[ser_index].pay_cycle}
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
                                  {errors.hosting_info[ser_index].pay_cycle}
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
                                       isInvalid={!!errors.hosting_info[ser_index].starting_date}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.hosting_info[ser_index].starting_date}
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
                          isInvalid={!!errors.hosting_info[ser_index].end_date}/>
                        <Form.Control.Feedback type='invalid'>
                            {errors.hosting_info[ser_index].end_date}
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
                                            value={val_ser.timelines}onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                           isInvalid={!!errors.hosting_info[ser_index].timelines}/>
                                  <Form.Control.Feedback type='invalid'>
                                      {errors.hosting_info[ser_index].timelines}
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
                                       isInvalid={!!errors.hosting_info[ser_index].cost}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.hosting_info[ser_index].cost}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </div>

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
                                      isInvalid={!!errors.hosting_info[ser_index].assigned_to}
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
                                  {errors.hosting_info[ser_index].assigned_to}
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
        </div>
        {/* End of Form */}

        <div className={styles.service_add_btn_main_div}>
          {
            ((packageData.length !== 0) && (localServiceInfo.hosting_info.length !== 0)) &&
            <button className={`${styles.service_save_btn} tbl_add_btn`} 
                onClick={(e)=>save_fun(e)}
                >
           Save
        </button>
          }
        

        <button className={styles.service_close_btn} 
                onClick={()=>cancel_fun()}
                >
           Close
        </button>
        </div>
        </>
        :
        <Loader/>
    }

    {
            close_modal &&
            <ClearHostingServiceDataModal
            show={close_modal}
            onHide={()=>setClose_modal(false)}
            setFormData={props.setFormData}
            setLocalServiceInfo={setLocalServiceInfo}
            setErrors={setErrors}
            add_editOnHide={()=>props.onHide()}
            setClear_check={setClear_check}/>
          }

          {/* {console.log('errors:',errors)} */}
    </>

    
  )
}
export default HostingService
