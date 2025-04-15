import React, { useState } from 'react'

//Css
import styles from '../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'

function AddForm() {
  //FormData
           const [formData,setFormData] = useState({
            service_name: '',
            service_code: '',
            category: '',
            description: '',
            price_rate: '',
            department: '',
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
              
              if(name === 'price_rate')
                {
                    if(value === '')
                        {
                            //newData[name] = '';
                            setFormData({
                               ...formData,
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
                            //newData[name] = numericValue;
                            setFormData({
                               ...formData,
                               [name]: `₹${numericValue}`
                            })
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
                service_name: '',
                service_code: '',
                category: '',
                description: '',
                price_rate: '',
                department: '',
                status: ''
               })
       
              }
           }
       
           //Validate
           const validate = () =>
           {
               const {
                service_name,
                service_code,
                category,
                description,
                price_rate,
                department,
                status
               } = {...formData}
       
               const newErrors = {}
       
               if(service_name === '') {newErrors.service_name = 'Please enter the service name'}
      
               if(service_code === '') {newErrors.service_code = 'Please enter the service code'}
      
               if(category === '') {newErrors.category = 'Please enter category'}
               
               if(description === '') {newErrors.description = 'Please enter the description'}

               if(price_rate === '' || price_rate === '.' || price_rate === '₹' || price_rate === '₹.') 
                {newErrors.price_rate = 'Please enter the price/rate'}
               
               if(department === '') {newErrors.department = 'Please enter the department'}

               if(status === '') {newErrors.status = 'Please select the status'}

               return newErrors
       
           }
       
           //Close
           const close_fun = () => 
           {
               setFormData({
                service_name: '',
                service_code: '',
                category: '',
                description: '',
                price_rate: '',
                deartment: '',
                status: ''
               })
       
               setErrors({
                service_name: '',
                service_code: '',
                category: '',
                description: '',
                price_rate: '',
                deartment: '',
                status: ''
               })
           }
  return (
    <>
       {/* Service Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='service_name'
                          placeholder='Enter Service Name'
                          className={styles.add_form_input}
                          value={formData.service_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.service_name}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Service Code		 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Code <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='service_code'
                          placeholder='Enter Service Code'
                          className={styles.add_form_input}
                          value={formData.service_code}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_code}/>
            <Form.Control.Feedback type='invalid'>
                {errors.service_code}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Category		 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Category <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='category'
                          placeholder='Enter Category'
                          className={styles.add_form_input}
                          value={formData.category}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.category}/>
            <Form.Control.Feedback type='invalid'>
                {errors.category}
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


           {/* Price / Rate */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Price / Rate <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='price_rate'
                          placeholder='Enter Price / Rate'
                          className={styles.add_form_input}
                          value={formData.price_rate}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.price_rate}/>
            <Form.Control.Feedback type='invalid'>
                {errors.price_rate}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Department */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Department <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='department'
                          placeholder='Enter Department'
                          className={styles.add_form_input}
                          value={formData.department}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.department}/>
            <Form.Control.Feedback type='invalid'>
                {errors.department}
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
