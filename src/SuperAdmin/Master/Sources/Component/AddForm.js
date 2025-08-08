import React, { useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'
import { useSelector } from 'react-redux'
import ClearAddFormModal from './ClearAddFormModal'
import button_loader from '../../../../assets/button_loader.gif'

function AddForm({setAdd_check,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
           const [formData,setFormData] = useState({
            src_name: '',
            src_code: '',
            description: '',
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
                  src_name:formData.src_name,
                  src_code: formData.src_code,
                  department_desc: formData.description,
                  status: formData.status,
                }
                //console.log('res_body:',res_body)

                //Remove once api is done
                setFormData({
                    src_name: '',
                    src_code: '',
                    description: '',
                    status: ''
                   })
                   setSave_check(false)
                   setToast_show(true)
                   setApi_del_ter_msg('Added')
                   setColor('green')
                  setAdd_check(true)
                  setClear_check(true) //Disabling clear

                // const response = await fetch(`${process.env.REACT_APP_BASE_URL}departments/add`,{
                //   method: 'POST',
                //   headers: {
                //     'Content-Type' : 'application/json',
                //     'x-auth-token' : auth_token
                //   },
                //   body: JSON.stringify(res_body)
                // })
          
                // const res_data = await response.json()
                // //console.log('res_data:',res_data)
                // if(res_data.status === '1')
                // {
                //   setFormData({
                //     src_name: '',
                //     src_code: '',
                //     description: '',
                //     status: ''
                //    })
                //    setSave_check(false)
                //    setToast_show(true)
                //    setApi_del_ter_msg(res_data.message)
                //    setColor('green')
                //   setAdd_check(true)
                //   setClear_check(true) //Disabling clear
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
           }
       
           //Validate
           const validate = () =>
           {
               const {
                src_name,
                src_code,
                description,
                status
               } = {...formData}
       
               const newErrors = {}
       
               if(src_name === '') {newErrors.src_name = 'Please enter the source name'}
      
               if(src_code === '') {newErrors.src_code = 'Please enter the source code'}
      
               if(description === '') {newErrors.description = 'Please enter description'}
      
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
       {/* Source Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Source Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='src_name'
                          placeholder='Enter Source Name'
                          className={styles.add_form_input}
                          value={formData.src_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.src_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.src_name}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Source Code	 */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Source Code	 <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='src_code'
                          placeholder='Enter Source Code'
                          className={styles.add_form_input}
                          value={formData.src_code}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.src_code}/>
            <Form.Control.Feedback type='invalid'>
                {errors.src_code}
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
                        }}
                        >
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
    </>
  )
}

export default AddForm
