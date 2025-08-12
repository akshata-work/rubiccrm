import React, { useState } from 'react'

//Css
import styles from '../../../styles/CommonCSS/AddModal.module.css'
import { Form, FormGroup } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import ClearAddFormModal from './ClearAddFormModal'
import button_loader from '../../../../assets/button_loader.gif'
import useCountries from '../../../../CustomHooks/useCountries'
import { AddStatusCRM } from '../../../../CommonData/AddStatusCRM'

function AddForm({setAdd_check,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
           const [formData,setFormData] = useState({
            country_id: '',
            state_name: '',
            status: ''
           }
          )
       
           const [errors,setErrors] = useState({
            country_id: '',
           state_name: '',
            status: ''
           })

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
            const auth_token = useSelector((state)=>state.crm_authData.token)
            const [save_check,setSave_check] = useState(false)
           const handleSubmit = async (e) =>
           {
              e.preventDefault()
              setSave_check(true)
              if(validate())
              {
              
                try
                {
                  
                const res_body = {
                  country_id:formData.country_id,
                  state_name: formData.state_name,
                  status: formData.status
                }
                //console.log('res_body:',res_body)

                const response = await fetch(`${process.env.REACT_APP_BASE_URL}states/add`,{
                  method: 'POST',
                  headers: {
                    'Content-Type' : 'application/json',
                    'x-auth-token' : auth_token
                  },
                  body: JSON.stringify(res_body)
                })
          
                const res_data = await response.json()
                //console.log('res_data:',res_data)
                if(res_data.status === '1')
                {
                  setFormData({
                    country_id: '',
                    state_name: '',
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
              else
              {
                setSave_check(false)
              }
           }
       
           //Validate
           const validate = () =>
           {
            const newErrors = {
                country_id: formData.country_id ? '' : 'Please select the country',
                state_name: formData.state_name ? '' : 'Please enter the state name',
                status: formData.status ? '' : 'Please select the status'
            };
        
            setErrors(newErrors);
        
            // Check if there are no errors
            return Object.values(newErrors).every( //every returns tru if the conditon are met condition is value === ''
                (value) =>
                    value === '' || // For single fields it checks that there is no error meaning the value is ''
                    (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                        Object.values(item).every((val) => val === '')
                    )) // For arrays like coordination_info and service_info
            );
       
           }
       
           //Close
           const [close_modal, setClose_modal] = useState(false);
           const close_fun = () => {
             if (!clear_check) {
               setClose_modal(true);
             }
           };
  

  //Country
  const country_arr = useCountries()

    //Status
        const status_arr = AddStatusCRM
  return (
    <>
           {/* Country */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Country <span>*</span>
            </Form.Label>
            <Form.Select name='country_id'
                         className={styles.add_form_input}
                         value={formData.country_id}
                         style={{ color: formData.country_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.country_id === "" ? "13px" : "16px",
                          fontWeight: formData.country_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.country_id}>
                        <option value='' disabled>Select</option>
                        {
                          country_arr.length !== 0 
                            ?
                              country_arr.map((val,index)=>{
                                return <option value={val.id} key={index}>{val.country_name}</option>
                              })
                              :
                              <option value='' disabled>0 Data</option>
                            }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.country_id}
            </Form.Control.Feedback>
          </Form.Group>
          

           {/* State Name */}
          <FormGroup className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
            State Name <span>*</span>
          </Form.Label>
              <Form.Control type='text'
                            name='state_name'
                            placeholder='Enter State'
                            className={styles.add_form_input}
                            value={formData.state_name}
                            onChange={(e)=> handleChange(e)}
                            isInvalid={!!errors.state_name}/>
              <Form.Control.Feedback type='invalid'>
                {errors.state_name}
              </Form.Control.Feedback>
              </FormGroup>

          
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
                                         <ClearAddFormModal
                                         show={close_modal}
                                         onHide={()=>setClose_modal(false)}
                                         setFormData={setFormData}
                                         setErrors={setErrors}
                                         setClear_check={setClear_check}/>
                                       }
        {/* {console.log('formData:',formData)} */}
    </>
  )
}

export default AddForm
