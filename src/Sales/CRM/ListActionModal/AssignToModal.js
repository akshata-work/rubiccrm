import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import { GetClientDetailAPI } from '../GetClientDetailAPI';
import Select from 'react-select';
import ClearAssignModal from './ClearAssignModal';

function AssignToModal(props) {
   //FormData
    const [formData,setFormData] = useState({
        company_name: '',
        industry_type: '',
        website_url: '',
        mobile_no: '',
        email: '',
        phone_no: '',
        number_employee: '',
        gst_no: '',
        source: '',
        referred_by: '',
        refer_name: '',
        street: '',
        zip: '',
        city: '',
        state: '',
        status: '',
        meeting_of_minutes: '',
        remarks: '',
            
        })
  
        const [selectedOptions, setSelectedOptions] = useState([]);
          const [user,setUser] = useState([])
          useEffect(()=>{
            getUser()
           },[])
                                           
          const getUser = async() =>
          {
            try
            {
               const res_data = await GetUserList(auth_token);
                //console.log('user list:',res_data)
              if(res_data.status === '1')
              {
              const data = res_data.data.map((val)=>({
                value: val.id,
                label: `${val.first_name} ${val.last_name}`
              }))
              setUser(data)
              }
              else 
              {
                setUser([])
              }
          }
          catch(error)
          {
            console.error('API error:',error)
          }
      }
                
  
    const [errors,setErrors] = useState({
        assigned_to: '',
    })
    
    //Preffilling the data
    useEffect(()=>
      {
        get_client_detail()
      },[user])
     
      const auth_token = useSelector((state) => state.crm_authData.token)
      const selected_arr_length = useRef(null)
      const get_client_detail = async () =>
      {
         const res_data = await GetClientDetailAPI(props.client_id,auth_token)
         if(res_data.status === '1')
         {
             const data = res_data.data
             //console.log('data:',data)
             setFormData({
              company_name: data.company_name !== 'undefined' && data.company_name !== null ? data.company_name : '',
              industry_type: data.industry_type !== 'undefined' && data.industry_type !== null ? data.industry_type : '',
              website_url: data.website_url !== 'undefined' && data.website_url !== null ? data.website_url : '',
              mobile_no: data.mobile_no !== 'undefined' && data.mobile_no !== null ? data.mobile_no : '',
              email: data.email !== 'undefined' && data.email !== null ? data.email : '',
              phone_no: data.phone_no !== 'undefined' && data.phone_no !== null ? data.phone_no : '',
              number_employee: data.no_of_employees !== 'undefined' && data.no_of_employees !== null ? data.no_of_employees.toString() : '',
              gst_no: data.gst_no !== 'undefined' && data.gst_no !== null ? data.gst_no : '',
              source: data.source !== 'undefined' && data.source !== null ? data.source : '',
              referred_by: data.referred_by !== 'undefined' && data.referred_by !== null ? data.referred_by : '',
              refer_name: data.referrer_name ? data.referrer_name : '',
              street: data.street !== 'undefined' && data.street !== null ? data.street : '',
              zip: data.pincode !== 'undefined' && data.pincode !== null ? data.pincode : '',
              city: data.city !== 'undefined' && data.city !== null ? data.city : '',
              state: data.state !== 'undefined' && data.state !== null ? data.state : '',
              status: data.status !== 'undefined' && data.status !== null ? data.status.toString() : '',
              meeting_of_minutes: data.minutes_of_meeting !== 'undefined' && data.minutes_of_meeting !== null ? data.minutes_of_meeting : '',
              remarks: data.remarks !== 'undefined' && data.remarks !== null ? data.remarks : '',
             })
            
             //Assign to
             //Setting multiselect
        const service_arr = data.assigned_to.split(',').map(Number);//After converting the string to array if the values inside the array should be number than use .map(Number)
        //console.log('service_arr:',service_arr)
        const serv_final_arr = user.length !== 0 ?
        // Filter service_api_data where id matches an element in array1
        user.filter(item => service_arr.includes(item.value)).map((val)=>({
          value: val.value,
        label: val.label
        }))
        : []
        setSelectedOptions(serv_final_arr)
        selected_arr_length.current = serv_final_arr.length //To keep track the array length
  
         }
      }
   
  
  
  
    //Submitt
    //Acess reg_id
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)

    const save_fun = async () =>
    {
        if (validateForm()) //If returning true than submits
        {
          const res_body = {
              reg_id: parseInt(reg_id),
              company_name: formData.company_name,
              industry_type: formData.industry_type,
              website_url: formData.website_url,
              email: formData.email,
              mobile_no: formData.mobile_no,
              phone_no: formData.phone_no,
              no_of_employees: parseInt(formData.number_employee),
              gst_no: formData.gst_no,
              source: formData.source,
              referred_by: formData.referred_by,
              referrer_name: formData.refer_name,
              street: formData.street,
              city: formData.city,
              state: formData.state,
              pincode: formData.zip,
              assigned_to: selectedOptions.map((val)=>val.value).toString(),
              minutes_of_meeting: formData.meeting_of_minutes,
              remarks: formData.remarks,
              status: formData.status
          }
          //console.log('res_body:',res_body)
          try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/edit/${props.client_id}`,{
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                  'x-auth-token': auth_token
                },
                body: JSON.stringify(res_body)
              })
              const res_data = await response.json()
              //console.log('res_data:',res_data)
              if(res_data.status === '1')
                {
                  props.setToast_show(true);
                  props.setApi_del_msg(res_data.message)
                  props.setColor('green')
                  props.onHide()
                }
                else
                {
                  props.setToast_show(true);
                  props.setApi_del_msg(res_data.message)
                  props.setColor('red')
                  props.onHide()
                }
            }
            catch(error)
            {
              console.error('Application error:',error)
            }
                
        } 
    }
  
    const validateForm = () => {
        const newErrors = {
           assigned_to: selectedOptions.length !== 0 ? '' : 'Assigned to is required',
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
    };
  
  
    //Close Modal
    const [close_modal,setClose_modal] = useState(false)
     const close_fun = () =>
     {
        
          //if(CheckFeild(formData) || selectedOptions.length === 0) //all feilds are empty
          if(selectedOptions.length === selected_arr_length.current) //Onload length is equal to selected option meansno change
          {
            props.onHide()
          }
          else
          {
            setClose_modal(true)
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
       Assigned To
        </p>

        <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
      
  </Modal.Header>
  <Modal.Body>
     
      {/* Assigned To */}
 <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Assigned To <span>*</span>
            </Form.Label>
            <Select
                isMulti
                options={user}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select"
                className={errors.assigned_to !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }/>

          {
            errors.assigned_to !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.assigned_to}
            </p>
          }
          </Form.Group>


    <div className={styles.add_btn_main_div}>
    <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>save_fun(e)}>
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
    <ClearAssignModal
    show={close_modal}
    onHide={()=>setClose_modal(false)}
    setSelectedOptions={setSelectedOptions}
    setErrors={setErrors}
    add_editOnHide={()=>props.onHide()}/>
   }
  </>
  )
}

export default AssignToModal
