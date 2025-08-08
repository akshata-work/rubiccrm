import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'
import { useSelector } from 'react-redux'

import Modal from 'react-bootstrap/Modal';
//Icons
import { IoClose } from "react-icons/io5";
import GetStateList from '../GetStateList'
import ClearEditDataModal from './ClearEditDataModal'
import button_loader from '../../../../assets/button_loader.gif'
import { CountryList } from '../../../../CommonData/CountryList'

function Edit(props) {
    //FormData
               const [formData,setFormData] = useState({
                country_id: '',
            states: [
              {
                state_name: '',
              }
            ]
               })
           
               const [errors,setErrors] = useState({
                           country_id: '',
                           states: [
                             {
                               state_name: '',
                             }
                           ]
                          })
    
              
                           //Prefilling data
                           useEffect(()=>{
                              getData()
                           },[])
                           
                           const auth_token = useSelector((state)=>state.crm_authData.token)
                           const getData = async() =>
                           {
                            //Uncomment once data is coming from api
                    //           try
                    //       {
                            
                    //         const res_data = await GetStateList(auth_token)
              
                    //         if(res_data.status === '1')
                    //         {
                    //           const data_arr = res_data.data.filter((val)=>val.id === props.state_id)
                    //           //console.log('state_id_data:',data_arr)
                    //           const data = data_arr[0]
                    //           setFormData({
                    //             country_id: data.country_id ? data.country_id : '', //Check once data is coming from api
                    //             states: data.states && data.states.length !== 0 ? //Check once data is coming from api
                    //   data.states.map((val)=>({
                    //     state_name: val.state_name ? val.state_name : '', //Check once data is coming from api
                    //  })) 
                    //  : {
                    //   state_name: '',
                    //  },
                    //           })
                    //         }
                    //       }
                    //       catch(error)
                    //       {
                    //           console.error('Application errors:',error)
                    //       }
                           }
           
               
               // OnChange
               const [clear_check,setClear_check] = useState(true)
               
           const handleChange = (e) =>
           {
            props.setApi_del_msg('')
              const {name,value} = e.target
              const newData = {...formData}
              setClear_check(false)
              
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

           //Add_forms
    const handleChange_multiForms = (e,id) =>
      {
         const {name,value} = e.target
         const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
         setClear_check(false)
  
         if(urlPattern.test(value))
          {
            setFormData((prevData)=>({
              ...prevData,
              states: prevData.states.map((form_val,index)=>
                  id === index ? {...form_val,[name]: ''} : form_val
              )
            }))
          }
          else
          {
         setFormData((prevData)=>({
              ...prevData,
              states: prevData.states.map((form_val,index)=>
                  id === index ? {...form_val,[name]: value} : form_val
              )
              }))
          }
           //Clearing the errors
           if (errors.states && errors.states[id]?.[name]) {
              setErrors((prevData) => ({
                  ...prevData,
                  states: prevData.states.map((form_val, index) =>
                      id === index ? { ...form_val, [name]: '' } : form_val
                  )
              }));
          }
         
        
      }
           
               //On Submit
               const reg_id = useSelector((state)=>state.crm_authData.reg_id)
               const [save_check,setSave_check] = useState(false)
               const handleSubmit = async (e) =>
           {
              e.preventDefault()
              setSave_check(true)
              if(validate())
              {
              
                try
                {
                  
                const res_body = {
                  country_id:formData.country_id,
                  states: formData.states,
                }
                //console.log('res_body:',res_body)
                //Remove once api are done
                setFormData({
                    country_id: '',
                    states: [
                    {
                      state_name: '',
                    }
                    ]
                   })
                   setSave_check(false)
                   props.setToast_show(true)
                   props.onHide()
                   props.setApi_del_msg('Added Successfully')
                   props.setColor('green')
                   setClear_check(true) //Disabling clear
                   

                // const response = await fetch(`${process.env.REACT_APP_BASE_URL}autoTasks/add`,{
                //   method: 'POST',
                //   headers: {
                //     'Content-Type' : 'application/json',
                //     'x-auth-token' : auth_token
                //   },
                //   body: JSON.stringify(res_body)
                // })
          
                // const res_data = await response.json()
                // //console.log('res_data:',res_data)
                // if(res_data.success)
                // {
                //   setFormData({
                //     country_id: '',
                //     states: [
                //     {
                //       state_name: '',
                //     }
                //     ]
                //    })
                //     setSave_check(false)
                  //  props.setToast_show(true)
                  //    props.onHide()
                  //  props.setApi_del_msg('Added Successfully')
                  //  props.setColor('green')
                  //  setClear_check(true) //Disabling clear
                // }
                // else
                // {
                //    setSave_check(false)
                  //  props.setToast_show(true)
                  //  props.onHide()
                  //  props.setApi_del_msg(res_data.error)
                  //  props.setColor('red')
                  //  setClear_check(true) //Disabling clear
                // }
              }
              catch(error)
              {
                console.error('API error:',error)
              }
               
       
              }
              else
              {
                setSave_check(false)
              }
           }
               
           
               //Validate
           const validate = () =>
           {
            const newErrors = {
                country_id: formData.country_id ? '' : 'Please select the country',
                states: formData.states.map((info) => ({
                    state_name: info.state_name ? '' : 'Please enter the state name',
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
      //Country
        const country_arr = CountryList //Once the list comes from api check the country_arr in country_id feild for status

         //Cancel Form
  const cancel_form_fun = (id) =>
    {
     
       if(formData.states.length !== 1)
       {
         setFormData((prevData)=>({
           ...prevData,
           states: prevData.states.filter((val,index)=>index!==id)
         }))

         setErrors((prevData)=>({
          ...prevData,
          states: prevData.states.filter((val,index)=>index!==id)
        }))
 
       }
     
    }
     // End of Cancel Forms

     //Add Forms
   const add_form_fun = () =>
    {
     
        setFormData((prevData)=>({
         ...prevData,
         states: [
             ...prevData.states,
             {
              state_name: '',
             }
         ]
        }))
 
        //Because error need to be set for the index also
        setErrors((prevErrors) => ({
         ...prevErrors,
         states: [
             ...prevErrors.states,
             {
              state_name: ''
             }
         ]
     }));
     
    }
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
                Edit State
                </p>
    
                <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
              
          </Modal.Header>
          <Modal.Body>
     {/* Country */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Country <span>*</span>
            </Form.Label>
            <Form.Select name='country_id'
                         className={styles.add_form_input}
                         value={formData.country_id}
                         style={{ color: formData.country_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.country_id === "" ? "13px" : "16px",
                          fontWeight: formData.country_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.country_id}>
                        <option value='' disabled>Select</option>
                        {
                          //     ((country_arr.length !== 0)&&
                          //   (country_arr.filter((val)=>val.status !== 0).length !== 0)
                          // ) 
                          ((country_arr.length !== 0)) 
                            ?
                              country_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                                return <option value={val.value} key={index}>{val.name}</option>
                              })
                              :
                              <option value='' disabled>0 Data</option>
                            }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.country_id}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
            States <span>*</span>
          </Form.Label>
          
          {
            formData.states.map((val,index)=>{
              return <div key={index}>
                <div className='d-flex justify-content-between align-items-center mb-3 gap-3'>
                  <div className='d-flex align-items-center gap-3 w-100'>
            <div>{index +1}.</div>
            

             {/* State Name */}
              <Form.Group className='w-100'>
              <Form.Control type='text'
                            name='state_name'
                            placeholder='Enter State'
                            className={styles.add_form_input}
                            value={val.state_name}
                            onChange={(e)=> handleChange_multiForms(e,index)}
                            isInvalid={!!errors.states[index].state_name}/>
              <Form.Control.Feedback type='invalid'>
                {errors.states[index].state_name}
              </Form.Control.Feedback>
              </Form.Group>
              </div>

             <div className={styles.add_cancel_btn_main_div}>
               <button className={`${styles.cross_btn} mt-0`} onClick={()=>cancel_form_fun(index)}>
                  X
              </button>
              <div className={styles.add_cancel_btn_text_div}>
                  Remove
              </div>
              </div>
          </div>
             

              </div>
            })
          }
          

          <div className={styles.add_multiform_btn_main_div}>
        <button className={`${styles.cross_btn} w-auto mb-4 mt-0`}
                onClick={()=>add_form_fun()}>
            + Add
        </button>
        </div>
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
                                          <ClearEditDataModal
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
