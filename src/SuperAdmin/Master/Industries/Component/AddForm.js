import React, { useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'
import { useSelector } from 'react-redux'
import ClearAddFormDataModal from './ClearAddFormDataModal'
import button_loader from '../../../../assets/button_loader.gif'

function AddForm({setAdd_check,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
           const [formData,setFormData] = useState({
            industry_name: '',
            industry_code: '',
            status: ''
           })
       
           const [errors,setErrors] = useState({})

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
       
           //On Submit
           const reg_id = useSelector((state)=>state.crm_authData.reg_id)
            const auth_token = useSelector((state)=>state.crm_authData.token)
            const [save_check,setSave_check] = useState(false)
           const handleSubmit = async (e) =>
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
                try
                {
                  
                const res_body = {
                  reg_id: reg_id,
                  industry_name:formData.industry_name,
                  industry_code: formData.industry_code,
                  status: formData.status,
                }
                //console.log('res_body_add:',res_body)
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}industries/add`,{
                  method: 'POST',
                  headers: {
                    'Content-Type' : 'application/json',
                    'x-auth-token' : auth_token
                  },
                  body: JSON.stringify(res_body)
                })
          
                const res_data = await response.json()
                //console.log('res_data_add:',res_data)
                if(res_data.status === '1')
                {
                  setFormData({
                    industry_name: '',
                    industry_code: '',
                    status: ''
                   })
                   setSave_check(false)
                   setToast_show(true)
                   setApi_del_ter_msg(res_data.message)
                   setColor('green')
                  setAdd_check(true)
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
           }
       
           //Validate
           const validate = () =>
           {
               const {
                industry_name,
                industry_code,
                status
               } = {...formData}
       
               const newErrors = {}
       
               if(industry_name === '') {newErrors.industry_name = 'Please enter the industry name'}
      
               if(industry_code === '') {newErrors.industry_code = 'Please enter the industry code'}
      
               if(status === '') {newErrors.status = 'Please select the status'}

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
                                                                                                        
                               }
  //Status
  const status_arr = AddStatusCRM
  return (
    <>
       {/* Industry Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Industry Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='industry_name'
                          placeholder='Enter Industry Name'
                          className={styles.add_form_input}
                          value={formData.industry_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.industry_name}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Industry Code	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Industry Code	 <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='industry_code'
                          placeholder='Enter Industry Code'
                          className={styles.add_form_input}
                          value={formData.industry_code}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry_code}/>
            <Form.Control.Feedback type='invalid'>
                {errors.industry_code}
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
                        {
                          status_arr.length !== 0 ?
                          status_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.status}
            </Form.Control.Feedback>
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
    </>
  )
}

export default AddForm
