import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import Select from 'react-select';

function Allocate(props) {
    //FormData
             const [formData,setFormData] = useState({
                client_name: '',
                service: '',
                starting_date: '',
                timelines: '',
             })

    const [selectedOptions, setSelectedOptions] = useState([]);
        const service_data = [
            { value: 'vikash kumar', label: 'Vikash Kumar' },
            { value: 'preeti savant', label: 'Preeti savant' },
            { value: 'amit', label: 'Amit' },
        ];
         
             const [errors,setErrors] = useState({
                client_name: '',
                service: '',
                starting_date: '',
                timelines: '',
                assigned_to: ''
             })
         
         
             // OnChange
             const handleChange = (e) =>
             {
                const {name,value} = e.target
                const newData = {...formData}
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
         
             //On Submit
             const handleSubmit = (e) =>
             {
                e.preventDefault()
                const formerrors = validate()
                if(Object.keys(formerrors).length > 0)
                {
                 setErrors(formerrors)
                }
                else
                {
                 setFormData({
                    client_name: '',
                    service: '',
                    starting_date: '',
                    timelines: '',
                 })
                 setSelectedOptions([])

                  //Clearing assignedto
          setErrors({
            ...errors,
            assigned_to: ''
          })
         
                 props.onHide()
                }
             }
         
             //Validate
             const validate = () =>
             {
                 const {
                    client_name,
                    service,
                    starting_date,
                    timelines,
                 } = {...formData}
         
                 const newErrors = {}
    
                 if(client_name === '') {newErrors.client_name = 'Please enter the client name'}
        
                 if(service === '') {newErrors.service = 'Please enter the service'}
        
                 if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}
        
                  if(timelines === '') {newErrors.timelines = 'Please enter the timelines'}
    
                 if(selectedOptions.length === 0) {newErrors.assigned_to = 'Please select the assigned to'}
    
                 return newErrors
         
             }
         
             //Close
             const close_fun = () => 
             {
                 setFormData({
                    client_name: '',
                    service: '',
                    starting_date: '',
                    timelines: '',
                 })
                 
                 setSelectedOptions([])
                 
                 setErrors({
                    client_name: '',
                    service: '',
                    starting_date: '',
                    timelines: '',
                    assigned_to: ''
                 })
                 props.onHide()
             }
  return (
    <>
    <Modal
   {...props}
   size="lg"
   aria-labelledby="contained-modal-title-vcenter"
   centered
   className={`${styles.timeline_modal} ${styles.crm_allocat_modal}`}>
   <Modal.Header className='d-flex justify-content-between align-items-center'>
    <p className={styles.timeline_modal_title}>
         Allocate Project
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    {/* Client Name  */}
    <Row>
        <Col lg={6}>
        <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Client Name  <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='client_name'
                       placeholder='Enter client name'
                       className={styles.add_form_input}
                       value={formData.client_name}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.client_name}/>
         <Form.Control.Feedback type='invalid'>
             {errors.client_name}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

    </Row>
    
    <div className={styles.crm_allocate_form_main_div}>
        <div>
        {/* Service */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Service <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='service'
                       placeholder='Enter service'
                       className={`${styles.add_form_input} ${styles.crm_add_form_input}`}
                       value={formData.service}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.service}/>
         <Form.Control.Feedback type='invalid'>
             {errors.service}
         </Form.Control.Feedback>
       </Form.Group>
        </div> 

        <div>
     {/* Starting Date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Starting Date <span>*</span>
         </Form.Label>
         <Form.Control type='date'
                       name='starting_date'
                       className={`${styles.add_form_input} ${styles.crm_add_form_input}`}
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
        </div>

        <div>
     {/* Starting Date */}
    <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Timelines <span>*</span>
         </Form.Label>
         <Form.Control type='text'
                       name='timelines'
                       placeholder='Enter the timelines'
                       className={`${styles.add_form_input} ${styles.crm_add_form_input}`}
                       value={formData.timelines}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.timelines}/>
         <Form.Control.Feedback type='invalid'>
             {errors.timelines}
         </Form.Control.Feedback>
       </Form.Group>
        </div>

        <div>
      {/* Assigned To */}
      <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Assigned To <span>*</span>
         </Form.Label>
         <Select
                isMulti
                options={service_data}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={errors.assigned_to !== '' && selectedOptions.length === 0 ? 
                  `${styles.add_form_multiselect_err} ${styles.crm_add_form_multiselect_err}`
                  :
                  `${styles.add_form_multiselect} ${styles.crm_add_form_multiselect}`
                }/>

          {
            errors.assigned_to !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.assigned_to}
            </p>
          }
       </Form.Group>
        </div>
    </div>
     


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
{/* 
 {console.log('formData:',formData)}
 {console.log('selected:',selectedOptions)}
 {console.log('errors:',errors)} */}
 </>
  )
}

export default Allocate
