import React, { useEffect } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import ClearReallocationDataModal from './ClearReallocationDataModal';

function ReallocationModal(props) {
    //FormData
    const [formData,setFormData] = useState({
        user_role: "", 
     })
 
     const [errors,setErrors] = useState({})
 
 
     // OnChange
      const [clear_check,setClear_check] = useState(true)
     const handleChange = (e) =>
     {
        
        const {name,value} = e.target
        setClear_check(value !== '' ? false : true)
        const newData = {...formData}
        const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
        if(urlPattern.test(value))
          {
            newData[name] = '';
          setFormData(newData)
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
     //Token
     const auth_token = useSelector((state)=>state.crm_authData.token)
     const reg_id = useSelector((state)=>state.crm_authData.reg_id)
     const handleSubmit = async (e) =>
     {
        e.preventDefault()
        const formerrors = validate()
        if(Object.keys(formerrors).length > 0)
        {
         setErrors(formerrors)
        }
        else
        {
            try
            {
                //Call the API common one
               const res_body ={
               assigned_to: formData.user_role,
               }
               //console.log('res_body:',res_body)
               const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/allocate/${props.lead_id}`,{
                method: 'POST',
                headers: {
                  'Content-Type' : 'application/json',
                    'x-auth-token': auth_token
                },
                body: JSON.stringify(res_body)
               })
               const res_data = await response.json()
               //console.log('res_data:',res_data)
               if(res_data.status === '1')
               {
                 setFormData({
                    user_role: "",
               })
               props.setToast_show(true)
               props.setApi_del_msg(res_data.message)
               props.setColor('green')
                  props.onHide()
               }
               else
               {
                  props.setToast_show(true)
                  props.setApi_del_msg(res_data.error)
                  props.setColor('red')
                  props.onHide()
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
            user_role,
         } = {...formData}
 
         const newErrors = {}
 
         if(user_role === '') {newErrors.user_role = 'Please select the user role'}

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
                                                              else
                                                              {
                                                               props.onHide()
                                                              }
                                                              
                                                            }
//Meeting Type
const [user_role,setUser_role] = useState([])
useEffect(()=>{
    getUserRole()
},[])

const getUserRole = async() =>
{
    try
           {
                const res_data = await GetUserList(auth_token)
                
                if(res_data.status === '1')
               {
                const data = res_data.data.filter((val)=>val.user_role === 'sales' || val.user_role === 'admin')
                //console.log('res_data_user:',data)
                   setUser_role(data)
               }
               else
               {
                   setUser_role([])
               }
           }
           catch(error)
           {
               console.error('API error:',error)
           } 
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
       Reallocate Leads
        </p>

        <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
      
  </Modal.Header>
  <Modal.Body>
     
      {/* User Role */}
 <Form.Group className={styles.add_form_grp}>
    <Form.Label className={styles.add_form_label}>
   Assigned To <span>*</span>
    </Form.Label>
    <Form.Select name='user_role'
                 className={styles.add_form_input}
                 value={formData.user_role}
                 style={{ color: formData.user_role === "" ? "#CBCBCB" : "#000000",
                   fontSize: formData.user_role === "" ? "13px" : "16px",
                   fontWeight: formData.user_role === "" ? "300px" : "400", }} 
                  onChange={(e)=> handleChange(e)}
                  isInvalid={!!errors.user_role}>
                <option value='' disabled>Select</option>
                {
                   user_role.length !== 0 ?
                   user_role.map((val,index)=>{
                      return <option value={val.id}>{val.first_name}</option>
                   })
                   :
                   <option value='' disabled>0 Data</option>
                }
                
    </Form.Select>
    <Form.Control.Feedback type='invalid'>
        {errors.user_role}
    </Form.Control.Feedback>
  </Form.Group>


    <div className={styles.add_btn_main_div}>
    <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
       Assign
    </button>

    <button className={styles.close_btn} onClick={()=>close_fun()}>
       Cancel
    </button>
    </div>
  </Modal.Body>
  </Modal>

  {
                         close_modal &&
                         <ClearReallocationDataModal
                         show={close_modal}
                         onHide={()=>setClose_modal(false)}
                         setFormData={setFormData}
                         setErrors={setErrors}
                         add_editOnHide={()=>props.onHide()}
                         setClear_check={setClear_check}/>
                       }
</>
)
}

export default ReallocationModal
