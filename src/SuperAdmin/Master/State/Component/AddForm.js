import React, { useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form, FormGroup } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetServices from '../../../../CustomHooks/useGetServices'
import { PMSPriority } from '../../../../CommonData/PMSPriority'
import ClearAddFormModal from './ClearAddFormModal'
import button_loader from '../../../../assets/button_loader.gif'
import { CountryList } from '../../../../CommonData/CountryList'

function AddForm({setAdd_check,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
           const [formData,setFormData] = useState({
            country_id: '',
            states: [
              {
                state_name: '',
              }
            ]
           }
          )
       
           const [errors,setErrors] = useState({
            country_id: '',
            states: [
              {
                state_name: '',
              }
            ]
           })

           const [clear_check,setClear_check] = useState(true)
       
       
           // OnChange
           const handleChange = (e) =>
           {
            setApi_del_ter_msg('')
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
            const auth_token = useSelector((state)=>state.crm_authData.token)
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
                   setToast_show(true)
                   setApi_del_ter_msg('Added Successfully')
                   setColor('green')
                   setAdd_check(true)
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
                //    setSave_check(false)
                //    setToast_show(true)
                //    setApi_del_ter_msg('Added Successfully')
                //    setColor('green')
                //    setAdd_check(true)
                //    setClear_check(true) //Disabling clear
                // }
                // else
                // {
                //   setSave_check(false)
                //   setToast_show(true)
                //   setApi_del_ter_msg(res_data.error)
                //   setColor('red')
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
           const [close_modal, setClose_modal] = useState(false);
           const close_fun = () => {
             if (!clear_check) {
               setClose_modal(true);
             }
           };
  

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

          <FormGroup className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
            States <span>*</span>
          </Form.Label>
          
          {
            formData.states.map((val,index)=>{
              return <div key={index}>
                <div className='d-flex justify-content-between align-items-center mb-3 gap-2'>
            <div>{index +1}.</div>
            

             {/* State Name */}
              <Form.Group>
              {/* <Form.Label className={styles.add_form_label}>
                State Name <span>*</span>
              </Form.Label> */}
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
          </FormGroup>
         
        
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} 
               onClick={(e)=>handleSubmit(e)}
               style={{pointerEvents : save_check ? 'none' : 'auto'}}
             >
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               '+ Add'
               } 
        </button>

        <button className={styles.close_btn} 
                onClick={()=>close_fun()}
                disabled={clear_check}
                style={{
                        pointerEvents: clear_check ? 'none' : 'auto'
                        }}>
           Clear
        </button>
        </div>
         
         {
                                         close_modal &&
                                         <ClearAddFormModal
                                         show={close_modal}
                                         onHide={()=>setClose_modal(false)}
                                         setFormData={setFormData}
                                         setErrors={setErrors}
                                         setClear_check={setClear_check}/>
                                       }
        {/* {console.log('formData:',formData)} */}
    </>
  )
}

export default AddForm
