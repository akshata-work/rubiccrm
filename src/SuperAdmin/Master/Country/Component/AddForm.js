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
            country_name: '',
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
                  country_name:formData.country_name,
                }
                //console.log('res_body:',res_body)

                //Remove this once api is received
                setFormData({
                    country_name: '',
                   })

                setSave_check(false)
                   setToast_show(true)
                   setApi_del_ter_msg('Country Added')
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
                //     country_name: '',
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
                country_name,
               } = {...formData}
       
               const newErrors = {}
       
               if(country_name === '') {newErrors.country_name = 'Please enter the country name'}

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
           
  return (
    <>
       {/* Country Name */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Country Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='country_name'
                          placeholder='Enter Country Name'
                          className={styles.add_form_input}
                          value={formData.country_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.country_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.country_name}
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
