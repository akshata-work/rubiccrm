import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'

//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';

function AddMeeting(props) {
     //FormData
     const [formData,setFormData] = useState({
        date: '',
        time: '',
        title: '',
        client: '',
        remark: ''
     })
 
     const [errors,setErrors] = useState({})
 
 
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
            date: '',
            time: '',
            title: '',
            client: '',
            remark: ''
         })
 
         props.onHide()
        }
     }
 
     //Validate
     const validate = () =>
     {
         const {
            date,
            time,
            title,
            client,
            remark
         } = {...formData}
 
         const newErrors = {}
 
         if(date === '') {newErrors.date = 'Please enter the date'}

         if(time === '') {newErrors.time = 'Please enter the time'}

         if(title === '') {newErrors.title = 'Please enter the title'}

         if(client === '') {newErrors.client = 'Please enter the client'}

         if(remark === '') {newErrors.remark = 'Please enter the remark'}
 
         return newErrors
 
     }
 
     //Close
     const close_fun = () => 
     {
         setFormData({
            date: '',
            time: '',
            title: '',
            client: '',
            remark: ''
         })
 
         setErrors({
            date: null,
            time: null,
            title: null,
            client: null,
            remark: null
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
            Add Meeting
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       {/* Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='date'
                          placeholder='Enter date'
                          className={styles.add_form_input}
                          value={formData.date}
                          style={{ color: formData.date === "" ? "#CBCBCB" : "#000000" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.date}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Time */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Time <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='time'
                          placeholder='Enter time'
                          className={styles.add_form_input}
                          value={formData.time}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.time}/>
            <Form.Control.Feedback type='invalid'>
                {errors.time}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Title */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Title <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='title'
                          placeholder='Enter Title'
                          className={styles.add_form_input}
                          value={formData.title}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.title}/>
            <Form.Control.Feedback type='invalid'>
                {errors.title}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Client */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='client'
                          placeholder='Enter Client Name'
                          className={styles.add_form_input}
                          value={formData.client}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client}/>
            <Form.Control.Feedback type='invalid'>
                {errors.client}
            </Form.Control.Feedback>
          </Form.Group>

       {/* Remark */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Remark <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='remark'
                          placeholder='Enter note'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.remark}/>
            <Form.Control.Feedback type='invalid'>
                {errors.remark}
            </Form.Control.Feedback>
          </Form.Group>
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           Submit
        </button>

        <button className={styles.close_btn} onClick={()=>close_fun()}>
           Cancel
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default AddMeeting
