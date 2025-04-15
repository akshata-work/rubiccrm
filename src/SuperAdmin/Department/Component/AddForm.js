import React, { useState } from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'

function AddForm() {
  //FormData
           const [formData,setFormData] = useState({
            dept_name: '',
            dept_code: '',
            description: '',
            status: ''
           })
       
           const [errors,setErrors] = useState({})

           const [clear_check,setClear_check] = useState(true)
       
       
           // OnChange
           const handleChange = (e) =>
           {
              const {name,value} = e.target
              const newData = {...formData}
              setClear_check(false) //Enabling clear
              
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
                dept_name: '',
                dept_code: '',
                description: '',
                status: ''
               })
       
              }
           }
       
           //Validate
           const validate = () =>
           {
               const {
                dept_name,
                dept_code,
                description,
                status
               } = {...formData}
       
               const newErrors = {}
       
               if(dept_name === '') {newErrors.dept_name = 'Please enter the department name'}
      
               if(dept_code === '') {newErrors.dept_code = 'Please enter the department code'}
      
               if(description === '') {newErrors.description = 'Please enter description'}
      
               if(status === '') {newErrors.status = 'Please select the status'}

               return newErrors
       
           }
       
           //Close
           const close_fun = () => 
           {
               setFormData({
                dept_name: '',
                dept_code: '',
                description: '',
                status: ''
               })
       
               setErrors({
                dept_name: '',
                dept_code: '',
                description: '',
                status: ''
               })
           }
  return (
    <>
       {/* Department Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Department Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='dept_name'
                          placeholder='Enter Department Name'
                          className={styles.add_form_input}
                          value={formData.dept_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.dept_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.dept_name}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Department Code	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Department Code	 <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='dept_code'
                          placeholder='Enter Department Code'
                          className={styles.add_form_input}
                          value={formData.dept_code}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.dept_code}/>
            <Form.Control.Feedback type='invalid'>
                {errors.dept_code}
            </Form.Control.Feedback>
          </Form.Group>

        {/* Description	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Description	 <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='description'
                          placeholder='Enter Description'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.description}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.description}/>
            <Form.Control.Feedback type='invalid'>
                {errors.description}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Status */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Status <span>*</span>
            </Form.Label>
            <Form.Select name='status'
                         className={styles.add_form_input}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.status === "" ? "13px" : "16px",
                          fontWeight: formData.status === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.status}>
                        <option value='' disabled>Select</option>
                        <option value='1'>Active</option>
                        <option value='0'>In Active</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.status}
            </Form.Control.Feedback>
          </Form.Group>

          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           + Add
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
    </>
  )
}

export default AddForm
