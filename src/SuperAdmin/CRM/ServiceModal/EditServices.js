import React, { useEffect, useRef,useState } from 'react'

//Css
import styles from '../../styles/CRM/AddClient.module.css'
import Modal from 'react-bootstrap/Modal';
import { AddPayScale } from '../../../CommonData/AddPayScale';
import { Col, Form, Row } from 'react-bootstrap';
function EditServices(props) {
     //Get PayScale
        const pay_cycle_arr = AddPayScale
        const [localData,setLocaldata] = useState({
            service_name: '',
            sub_services: '',
            timelines: '',
            pay_cycle: '',
            starting_date: '',
            cost: ''
        })

        const [errors,setErrors] = useState({})

        useEffect(()=>{
            if(props.edit_id !== '')
            {
                const data = props.formData.service_info.filter((val,index) => index === props.edit_id)
                setLocaldata({
                    service_name: data[0].service_name,
                    sub_services: data[0].sub_services,
                    timelines: data[0].timelines,
                    pay_cycle: data[0].pay_cycle,
                    starting_date: data[0].starting_date,
                    cost: data[0].cost  
                })
                
            }
        },[props.edit_id])

    const handleChange = (e) =>
    {
        const {name,value} = e.target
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
                            [name]: `₹${numericValue}`
                           })
                       }
         
                     }
             }
             else
             {
                setLocaldata({
                    ...localData,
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
        timelines,
        pay_cycle,
        starting_date,
        cost
       } = localData

       const newErrors = {}

       if(localData.service_name === 'Development' && timelines === '')
       {
        newErrors.timelines = 'Please enter timelines'
       }

       if(pay_cycle === '')
       {
        newErrors.pay_cycle = 'Please select pay cycle'
       }

       if(starting_date === '')
       {
        newErrors.starting_date = 'Please select starting date'
       }

       if(cost === '' || cost === '.' || cost === '₹.' || cost === '₹')
       {
        newErrors.cost = 'Please enter cost'
       }

       return newErrors
    };
  return (
    <>
        <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className={styles.service_modal}>
           
            <Modal.Body>
                            <Row>
                              <Col lg={2} md={6} className={styles.coordinate_service_col}>
                              <Form.Group>
                                <Form.Label className={styles.add_form_label}>
                                Service <span>*</span>
                                </Form.Label>
                                <Form.Control type='text'
                                              name='service_name'
                                              placeholder='Enter Service'
                                              className={styles.add_form_input}
                                              value={localData.service_name}
                                              readOnly/>
                              </Form.Group>
                              </Col>
                               
                               {
                                  localData.service_name !== 'Development' &&
                                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                                  <Form.Group>
                                    <Form.Label className={styles.add_form_label}>
                                    Sub Service <span>*</span>
                                    </Form.Label>
                                    <Form.Control type='text'
                                                  name='sub_services'
                                                  placeholder='Enter Sub Service'
                                                  className={styles.add_form_input}
                                                  value={localData.sub_services}
                                                  readOnly/>
                                  </Form.Group>
                                  </Col>
                               }
      
                               {
                                  localData.service_name === 'Development' &&
                                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                                  <Form.Group>
                                    <Form.Label className={styles.add_form_label}>
                                    Timelines <span>*</span>
                                    </Form.Label>
                                    <Form.Control type='text'
                                                  name='timelines'
                                                  placeholder='Enter Timelines'
                                                  className={styles.add_form_input}
                                                  value={localData.timelines}onChange={(e)=> handleChange(e)}
                                                 isInvalid={!!errors.timelines}/>
                                        <Form.Control.Feedback type='invalid'>
                                            {errors.timelines}
                                        </Form.Control.Feedback>
                                  </Form.Group>
                                  </Col>
                               }
                             
                    
                              <Col lg={2} md={6} className={styles.coordinate_service_col}>
                              <Form.Group>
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
                              </Col>
                    
                              <Col lg={2} md={6} className={styles.coordinate_service_col}>
                              <Form.Group>
                                <Form.Label className={styles.add_form_label}>
                                Starting Date <span>*</span>
                                </Form.Label>
                                <Form.Control type='date'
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
                              </Col>
                    
                              <Col lg={4} md={6}>
                              <Form.Group>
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
                              </Col>
                            </Row>
                           
      
              <div className={styles.service_add_btn_main_div}>
              <button className={`${styles.service_save_btn} tbl_add_btn`} 
                      onClick={(e)=>save_fun(e)}
                      >
                 Edit
              </button>
      
              <button className={styles.service_close_btn} 
                      onClick={()=>props.onHide()}
                      >
                 Close
              </button>
              </div>
            </Modal.Body>
            
          </Modal>
    </>
  )
}

export default EditServices
