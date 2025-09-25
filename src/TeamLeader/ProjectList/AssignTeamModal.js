import React, { useEffect } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import ClearAssignTeamDataModal from './ClearAssignTeamDataModal';

function AssignTeamModal(props) {
    const [selectedOptions, setSelectedOptions] = useState([]);
    useEffect(()=>{
     getUserData()
    },[])
    
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const [userData,setUserData] = useState([])
    const [originalUserData,setOriginalUserData] = useState([])
    const getUserData = async() =>
    {
       try
       {
         const res_data = await GetUserList(auth_token)
         if(res_data.status === '1')
         {
            const data = res_data.data.map((val)=>({
                value: val.id,
                label: `${val.first_name} ${val.last_name}`
            }))
            setUserData(data)
            setOriginalUserData(res_data.data)
         }
         else
         {
            setUserData([])
            setOriginalUserData([])
         }
       }
       catch(error)
       {
        console.error('API error:',error)
       }
    }


const [errors,setErrors] = useState({
    users: ''
         })


 //On Submit
  const getRoles = (id) =>
  {
    if(originalUserData.length !== 0)
    {
        const result = originalUserData.filter((val)=>val.id === id)
        if(result.length !== 0)
        {
            return result[0].user_role
        }
        else
        {
            return ''
        }
    }
  }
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
          
        const res_body = {
            members: selectedOptions.map((val)=>({
                user_id: val.value,
                role: getRoles(val.value)
            })),
        }
        //console.log('res_body:',res_body)
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/${props.proj_id}/team`,{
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
            setSelectedOptions([])
            //Clearing the error
            setErrors({
                ...errors,
                users: ''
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
    const newErrors ={}
     //Assigned to
     if(selectedOptions.length === 0)
        {
            newErrors.users = 'Please select users'
        }

         return newErrors

 }

 //Close
 const [close_modal,setClose_modal] = useState(false)
 const close_fun = () => 
 {
  
  if(selectedOptions.length !== 0)
  {
    setClose_modal(true)
  }
  else
  {
      props.onHide()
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
    Assign Team
    </p>

    <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
  
</Modal.Header>
<Modal.Body>

   {/* Users */}
   <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Users <span>*</span>
         </Form.Label>
         <Select
                isMulti
                options={userData}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={errors.users !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }/>

          {
            errors.users !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.users}
            </p>
          }
       </Form.Group>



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

{
           close_modal &&
           <ClearAssignTeamDataModal
           show={close_modal}
           onHide={()=>setClose_modal(false)}
           setSelectedOptions={setSelectedOptions}
           setErrors={setErrors}
           add_editOnHide={()=>props.onHide()}/>
         }
{/* {console.log('selectedoptons:',selectedOptions)} */}
</>
)
}

export default AssignTeamModal
