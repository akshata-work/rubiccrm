import React, { useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form, FormGroup } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetServices from '../../../../CustomHooks/useGetServices'
import { PMSPriority } from '../../../../CommonData/PMSPriority'
import ClearAddFormDataModal from './ClearAddFormDataModal'
import button_loader from '../../../../assets/button_loader.gif'

function AddForm({setTask_check,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
           const [formData,setFormData] = useState({
            services: '',
            template_name: '',
            tasks: [
              {
                title: '',
                description: '',
                estimated_hours: '',
                priority: '',
                order_index: ''
              }
            ]
           }
          )
       
           const [errors,setErrors] = useState({
            services: '',
            template_name: '',
            tasks: [
              {
                title: '',
                description: '',
                estimated_hours: '',
                priority: '',
                order_index: ''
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
              tasks: prevData.tasks.map((form_val,index)=>
                  id === index ? {...form_val,[name]: ''} : form_val
              )
            }))
          }
          else
          {
          if((name === 'order_index') || (name === 'estimated_hours'))
           {
            const val = e.target.value.replace(/[^0-9]/g,'')
            setFormData((prevData)=>({
              ...prevData,
              tasks: prevData.tasks.map((form_val,index)=>
                  id === index ? {...form_val,[name]: val} : form_val
              )
            }))
            }
           else
           {
             setFormData((prevData)=>({
              ...prevData,
              tasks: prevData.tasks.map((form_val,index)=>
                  id === index ? {...form_val,[name]: value} : form_val
              )
              }))
           }
          }
           //Clearing the errors
           if (errors.tasks && errors.tasks[id]?.[name]) {
              setErrors((prevData) => ({
                  ...prevData,
                  tasks: prevData.tasks.map((form_val, index) =>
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
                  service_id:formData.services,
                  template_name: formData.template_name,
                  tasks: formData.tasks,
                }
                //console.log('res_body:',res_body)
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}autoTasks/add`,{
                  method: 'POST',
                  headers: {
                    'Content-Type' : 'application/json',
                    'x-auth-token' : auth_token
                  },
                  body: JSON.stringify(res_body)
                })
          
                const res_data = await response.json()
                //console.log('res_data:',res_data)
                if(res_data.success)
                {
                  setFormData({
                    services: '',
                    template_name: '',
                    tasks: [
                      {
                        title: '',
                        description: '',
                        estimated_hours: '',
                        priority: '',
                        order_index: ''
                      }
                    ]
                   })
                   setSave_check(false)
                   setToast_show(true)
                   setApi_del_ter_msg('Added Successfully')
                   setColor('green')
                   setTask_check(true)
                   setClear_check(true) //Disabling clear
                }
                else
                {
                  setSave_check(false)
                  setToast_show(true)
                  setApi_del_ter_msg(res_data.error)
                  setColor('red')
                }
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
                services: formData.services ? '' : 'Please select the service',
                template_name: formData.template_name ? '' : 'Please enter template name',
                tasks: formData.tasks.map((info) => ({
                    title: info.title ? '' : 'Please enter the title',
                    description: info.description ? '' : 'Enter the description',
                    estimated_hours: info.estimated_hours ? '' : 'Enter estimated hours',
                    priority: info.priority ? '' : 'Select priority',
                    order_index: info.order_index ? '' : 'Enter the order index',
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
                                                                                                         
                                }
  

  //Services
  const service_arr = useGetServices()

  //Cancel Form
  const cancel_form_fun = (id) =>
    {
     
       if(formData.tasks.length !== 1)
       {
         setFormData((prevData)=>({
           ...prevData,
           tasks: prevData.tasks.filter((val,index)=>index!==id)
         }))

         setErrors((prevData)=>({
          ...prevData,
          tasks: prevData.tasks.filter((val,index)=>index!==id)
        }))
 
       }
     
    }
     // End of Cancel Forms

     //Add Forms
   const add_form_fun = (form_name) =>
    {
     
        setFormData((prevData)=>({
         ...prevData,
         tasks: [
             ...prevData.tasks,
             {
              title: '',
              description: '',
              estimated_hours: '',
              priority: '',
              order_index: ''
             }
         ]
        }))
 
        //Because error need to be set for the index also
        setErrors((prevErrors) => ({
         ...prevErrors,
         tasks: [
             ...prevErrors.tasks,
             {
              title: '',
              description: '',
              estimated_hours: '',
              priority: '',
              order_index: ''
             }
         ]
     }));
     
    }

    //Prority
    const priority_data = PMSPriority
  return (
    <>
           {/* Services */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Services <span>*</span>
            </Form.Label>
            <Form.Select name='services'
                         className={styles.add_form_input}
                         value={formData.services}
                         style={{ color: formData.services === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.services === "" ? "13px" : "16px",
                          fontWeight: formData.services === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.services}>
                        <option value='' disabled>Select</option>
                        {
                              ((service_arr.length !== 0)&&
                            (service_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                              service_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                                return <option value={val.id} key={index}>{val.service_name}</option>
                              })
                              :
                              <option value='' disabled>0 Data</option>
                            }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.services}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Template Name */}
           <Form.Group className={styles.add_form_grp}>
                      <Form.Label className={styles.add_form_label}>
                      Template Name <span>*</span>
                      </Form.Label>
                      <Form.Control type='text'
                                    name='template_name'
                                    placeholder='Enter Template Name'
                                    className={styles.add_form_input}
                                    value={formData.template_name}
                                    onChange={(e)=> handleChange(e)}
                                     isInvalid={!!errors.template_name}/>
                      <Form.Control.Feedback type='invalid'>
                          {errors.template_name}
                      </Form.Control.Feedback>
                    </Form.Group>

          <FormGroup className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
            Task Information <span>*</span>
          </Form.Label>
          
          {
            formData.tasks.map((val,index)=>{
              return <div key={index}>
                <div className='d-flex justify-content-between align-items-center'>
            <div>{index +1}.</div>

             <div className={styles.add_cancel_btn_main_div}>
               <button className={styles.cross_btn} onClick={()=>cancel_form_fun(index)}>
                  X
              </button>
              <div className={styles.add_cancel_btn_text_div}>
                  Remove
              </div>
              </div>
          </div>
             
             {/* Title */}
              <Form.Group className={styles.add_form_grp}>
              <Form.Label className={styles.add_form_label}>
                Title <span>*</span>
              </Form.Label>
              <Form.Control type='text'
                            name='title'
                            placeholder='Enter title'
                            className={styles.add_form_input}
                            value={val.title}
                            onChange={(e)=> handleChange_multiForms(e,index)}
                            isInvalid={!!errors.tasks[index].title}/>
              <Form.Control.Feedback type='invalid'>
                {errors.tasks[index].title}
              </Form.Control.Feedback>
              </Form.Group>

              {/* description */}
              <Form.Group className={styles.add_form_grp}>
              <Form.Label className={styles.add_form_label}>
              Description <span>*</span>
              </Form.Label>
              <Form.Control type='text'
                            name='description'
                            placeholder='Enter description'
                            className={styles.add_form_input}
                            value={val.description}
                            onChange={(e)=> handleChange_multiForms(e,index)}
                            isInvalid={!!errors.tasks[index].description}/>
              <Form.Control.Feedback type='invalid'>
                {errors.tasks[index].description}
              </Form.Control.Feedback>
              </Form.Group>

               {/* estimated_hours */}
               <Form.Group className={styles.add_form_grp}>
              <Form.Label className={styles.add_form_label}>
              Estimated hours <span>*</span>
              </Form.Label>
              <Form.Control type='text'
                            name='estimated_hours'
                            placeholder='Enter estimated hours'
                            className={styles.add_form_input}
                            value={val.estimated_hours}
                            onChange={(e)=> handleChange_multiForms(e,index)}
                            isInvalid={!!errors.tasks[index].estimated_hours}/>
              <Form.Control.Feedback type='invalid'>
                {errors.tasks[index].estimated_hours}
              </Form.Control.Feedback>
              </Form.Group>

               {/* priority */}
               <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Priority <span>*</span>
                    </Form.Label>
                    <Form.Select name='priority'
                                 className={styles.add_form_input}
                                 value={val.priority}
                                 style={{ color: val.priority === "" ? "#CBCBCB" : "#000000",
                                  fontSize: val.priority === "" ? "13px" : "16px",
                                  fontWeight: val.priority === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange_multiForms(e,index)}
                                   isInvalid={!!errors.tasks[index].priority}>
                                <option value='' disabled>Select</option>
                                {
                                  priority_data.length !== 0 ?
                                    priority_data.map((val,index)=>{
                                        return <option value={val.value} key={index}>{val.name}</option>
                                    })
                                    :
                                    <option value='' disabled>0 Data</option>
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.tasks[index].priority}
                    </Form.Control.Feedback>
                  </Form.Group>

                   {/* Order Index */}
              <Form.Group className={styles.add_form_grp}>
              <Form.Label className={styles.add_form_label}>
                Order Index <span>*</span>
              </Form.Label>
              <Form.Control type='text'
                            name='order_index'
                            placeholder='Enter Order Index'
                            className={styles.add_form_input}
                            value={val.order_index}
                            onChange={(e)=> handleChange_multiForms(e,index)}
                            isInvalid={!!errors.tasks[index].order_index}/>
              <Form.Control.Feedback type='invalid'>
                {errors.tasks[index].order_index}
              </Form.Control.Feedback>
              </Form.Group>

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
                                         <ClearAddFormDataModal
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
