import React from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';

function EditModal(props) {
    //FormData
         const [formData,setFormData] = useState({
            server_name: '',
            server_type: '',
            capacity: '',
            type: '',
            server_amount: '',
            note: '',
         })
     
         const [errors,setErrors] = useState({})
     
     
         // OnChange
         const handleChange = (e) =>
         {
            const {name,value} = e.target
            const newData = {...formData}
            if(name === 'server_amount')
            {
                if(value === '')
                    {
                        newData[name] = '';
                       setFormData(newData) 
                      return
                    }
                    else
                    {
                      const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                      if ((numericValue.match(/\./g) || []).length > 1) 
                     {
                        e.target.value = ''
                        return; // Prevent the change if there's more than one dot
                      }
                      else
                      {
                        newData[name] = numericValue;
                        setFormData(newData) 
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
                server_name: '',
                server_type: '',
                capacity: '',
                type: '',
                server_amount: '',
                note: '',
             })
     
             props.onHide()
            }
         }
     
         //Validate
         const validate = () =>
         {
             const {
                server_name,
                server_type,
                capacity,
                type,
                server_amount,
                note,
             } = {...formData}
     
             const newErrors = {}

     
             if(server_name === '') {newErrors.server_name = 'Please enter the server name'}
    
             if(server_type === '') {newErrors.server_type = 'Please select the server type'}
    
             if(capacity === '') {newErrors.capacity = 'Please select the capacity'}
    
             if(type === '') {newErrors.type = 'Please select type'}

             if(server_amount === '' || server_amount === '.') {newErrors.server_amount = 'Please enter the amount'}

             if(note === '') {newErrors.note = 'Please enter the note'}

             return newErrors
     
         }
     
         //Close
         const close_fun = () => 
         {
             setFormData({
                server_name: '',
                server_type: '',
                capacity: '',
                type: '',
                server_amount: '',
                note: '',
             })
     
             setErrors({
                server_name: '',
                server_type: '',
                capacity: '',
                type: '',
                server_amount: '',
                note: '',
             })
             props.onHide()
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
            Edit Server
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='server_name'
                          placeholder='Enter Server Name'
                          className={styles.add_form_input}
                          value={formData.server_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.server_name}
            </Form.Control.Feedback>
          </Form.Group>

        
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server Type <span>*</span>
            </Form.Label>
            <Form.Select name='server_type'
                         className={styles.add_form_input}
                         value={formData.server_type}
                         style={{ color: formData.server_type === "" ? "#CBCBCB" : "#000000" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_type}>
                        <option value='' disabled>Select</option>
                        <option value='aws'>AWS</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.server_type}
            </Form.Control.Feedback>
          </Form.Group>

       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Capacity (Size) <span>*</span>
            </Form.Label>
            <Form.Select name='capacity'
                         className={styles.add_form_input}
                         value={formData.capacity}
                         style={{ color: formData.capacity === "" ? "#CBCBCB" : "#000000" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.capacity}>
                        <option value='' disabled>Select</option>
                        <option value='256GB'>256GB</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.capacity}
            </Form.Control.Feedback>
          </Form.Group>
         
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Type <span>*</span>
            </Form.Label>
            <Form.Select name='type'
                         className={styles.add_form_input}
                         value={formData.type}
                         style={{ color: formData.type === "" ? "#CBCBCB" : "#000000" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.type}>
                        <option value='' disabled>Select</option>
                        <option value='yearly'>Yearly</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.type}
            </Form.Control.Feedback>
          </Form.Group>


       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server Amount <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='server_amount'
                          placeholder='Enter Server Amount'
                          className={styles.add_form_input}
                          value={formData.server_amount}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_amount}/>
            <Form.Control.Feedback type='invalid'>
                {errors.server_amount}
            </Form.Control.Feedback>
          </Form.Group>

      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='note'
                          placeholder='Enter address'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.note}/>
            <Form.Control.Feedback type='invalid'>
                {errors.note}
            </Form.Control.Feedback>
          </Form.Group>
        <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           Save
        </button>

        <button className={styles.close_btn} onClick={()=>close_fun()}>
           Close
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default EditModal
