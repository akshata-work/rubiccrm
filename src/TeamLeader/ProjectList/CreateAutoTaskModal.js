import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import { Col, Form, Modal, Row } from 'react-bootstrap'
import { IoClose } from 'react-icons/io5'
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound'
import { useSelector } from 'react-redux'
import useGetServices from '../../CustomHooks/useGetServices'
import { GetUserList } from '../../CommonFunctions/GetUserList'
import ClearAutoTaskDataModal from './ClearAutoTaskDataModal'
import button_loader from '../../assets/button_loader.gif'

function CreateAutoTaskModal(props) {

  const [formData,setFormData] = useState({
    services: '',
    template_id: '',
    assigned_to: ''
  })

  const [errors,setErrors] = useState({
    services: '',
    template_id: '',
    assigned_to: ''
  })

  //OnChange
   const auth_token = useSelector((state)=>state.crm_authData.token)
   const [templates_arr,setTemplates_arr] = useState([])
   const [template_detail,setTemplate_detail] = useState([])
    const [clear_check,setClear_check] = useState(true)
  const handleChange = async(e) =>
  {
    
    const {name,value} = e.target
    setClear_check(value !== '' ? false : true)
    const newData = {...formData}
    if(name === 'services')
    {
      console.log('test')
      //Clearing task Template error
      setErrors({
        ...errors,
        template_id: ''
      })

      //Api 
      try
      {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}autoTasks/service/${value}`,{
          method: 'GET',
          headers: {
            'Content-Type' : 'application/json',
            'x-auth-token': auth_token
          },
      })
      const res_data = await response.json()
      //console.log('res_data:',res_data)
      if(res_data.success)
      {
        setTemplates_arr(res_data.templates)
        //Storing the service value
        setFormData({
          ...formData,
          [name]: value,
          template_id: ''//Clearing template_id
        })
      }
      else
      {
        props.setToast_show(true)
        props.setToast_msg(res_data.error)
        props.setColor('red')
        props.onHide()
      }
      }
      catch(error)
      {
        console.error('API error:',error)
      }
    }
    else if(name === 'template_id')
    {
       //Api 
       try
       {
         const response = await fetch(`${process.env.REACT_APP_BASE_URL}autoTasks/template/${value}/tasks`,{
           method: 'GET',
           headers: {
             'Content-Type' : 'application/json',
             'x-auth-token': auth_token
           },
       })
       const res_data = await response.json()
       //console.log('res_data_template_details:',res_data)
       if(res_data.success)
       {
        setTemplate_detail(res_data.tasks)
        //Storing the data
        newData[name] = value;
        setFormData(newData)
       }
       else
       {
         props.setToast_show(true)
         props.setToast_msg(res_data.error)
         props.setColor('red')
         props.onHide()
       }
       }
       catch(error)
       {
         console.error('API error:',error)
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
              [name]: ''
          })
      }
  }

  //Service
  const service_arr = useGetServices()

  //User
        const [user,setUser] = useState([])
        useEffect(()=>{
          getUserData()
        },[])
        const getUserData = async() =>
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


  //Submitt
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const [save_check,setSave_check] = useState(false)
  const handleSubmit = async(e) =>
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
      if(templates_arr.length !== 0)
      {
         try
         {
          const res_body = {
            template_id: formData.template_id,
            created_by: reg_id,
            assigned_to: formData.assigned_to
           }
  
          // console.log('res_body:',res_body)

           const response = await fetch(`${process.env.REACT_APP_BASE_URL}autoTasks/${props.project_id}/auto-create-from-template`,{
            method: 'POST',
            headers: {
              'Content-Type' : 'application/json',
              'x-auth-token': auth_token
            },
            body: JSON.stringify(res_body)
        })
        const res_data = await response.json()
        //console.log('res_data:',res_data)
        
        if(res_data.success)
        {
          setFormData({
            services: '',
            template_id: '',
            assigned_to: ''
           })
           setSave_check(false)
           props.setToast_show(true)
           props.setToast_msg(res_data.message)
           props.setColor('green')
           props.onHide()
        }
        else
        {
          setSave_check(false)
          props.setToast_show(true)
          props.setToast_msg(res_data.error)
          props.setColor('red')
          props.onHide()
        }
         }
         catch(error)
         {
          console.error('API error:',error);
         }
      }
    }
  }

  const validate = () =>
  {
    const {
      services,
      template_id,
      assigned_to
   } = {...formData}

   const newErrors = {}

   if(services === '') {newErrors.services = 'Please select services'}

   if(assigned_to === '') {newErrors.assigned_to = 'Please select assigned to'}

   if((services !== '') && (templates_arr.length !== 0))
   {
    if(template_id === '') {newErrors.template_id = 'Please select the above task template'}
   }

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
  

  return (
  <>
    <Modal
   {...props}
   size="lg"
   aria-labelledby="contained-modal-title-vcenter"
   centered
   className={styles.timeline_modal}>
   <Modal.Header className='d-flex justify-content-between align-items-center'>
    <p className={styles.timeline_modal_title}>
         Create Auto Task
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    <Row>
       {/* Services */}
      <Col md={6}>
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

      {
        (formData.services !== '' && templates_arr.length === 0) &&
        <p className='error_form_msg'>
          Please select other service since there is no task template for this service
        </p>
      }
      </Col>
      
      {/* Assigned to */}
      <Col md={6}>
      <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Assigned to <span>*</span>
                </Form.Label>
                <Form.Select name='assigned_to'
                             className={styles.add_form_input}
                             value={formData.assigned_to}
                             style={{ color: formData.assigned_to === "" ? "#CBCBCB" : "#000000",
                              fontSize: formData.assigned_to === "" ? "13px" : "16px",
                              fontWeight: formData.assigned_to === "" ? "300px" : "400", }} 
                              onChange={(e)=> handleChange(e)}
                              isInvalid={!!errors.assigned_to}>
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
      </Col>
    </Row>
   
     

    {/* Check box design */}
    {
      formData.services !== '' &&
      <>
      {
        templates_arr.length !== 0 ?
        <>
        <div className={styles.create_auto_task_checkbox_main_div}>
          {
            templates_arr.map((val,index)=>{
              return <Form.Check
              type='checkbox'
              name='template_id'
              label={val.template_name}
              value={val.id}
              onChange={(e)=> handleChange(e)}
              checked = {parseInt(formData.template_id) === val.id}
              className={styles.check_box}
              key={index}
                    />
            })
          }
      
    </div>

    {
      errors.template_id !== '' &&
      <p className='error_form_msg'>
         {errors.template_id}
      </p>
    }
    
    {
      formData.template_id !== '' &&
      <>
      {
        template_detail.length !== 0 ?
        <Row className='mt-3'>
        {
          template_detail.map((val,index) => {
            return <Col md={6} key={index}>
            <p className={styles.create_auto_task_serv_list}>
            {val.title ? val.title : ''}
            </p>
      
            </Col>
          })
        }
      
    </Row>
    :
    <NoDataFound/>
      }
      </>
      
    }
    
        </>
        :
        <NoDataFound/>
      }
    
    </>
    }
    
    {/* End of Check box design */}
     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}
             style={{pointerEvents: ((formData.services !== '' && templates_arr.length === 0) || save_check) ? 'none' : 'auto'}}>
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Create'
               } 
        
     </button>

     <button className={styles.close_btn} 
             onClick={()=>close_fun()}>
        Cancel
     </button>
     </div>
   </Modal.Body>
   
 </Modal>

  {
     close_modal &&
     <ClearAutoTaskDataModal
     show={close_modal}
     onHide={()=>setClose_modal(false)}
     setFormData={setFormData}
     setErrors={setErrors}
     add_editOnHide={()=>props.onHide()}
     setClear_check={setClear_check}/>
   }

{/* {console.log('formData:',formData)} */}
 </>
  )
}

export default CreateAutoTaskModal
