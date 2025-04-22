import React, { useEffect } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import useGetDepartments from '../../CustomHooks/useGetDepartments';
import { useSelector } from 'react-redux';
import { AddUserRole } from '../../CommonData/AddUserRole';
import useGetServerList from '../../CustomHooks/useGetServerList';
import GetPackageAPI from '../../CommonFunctions/GetPackageAPI';

function AssignServerModal(props) {
    //FormData
    const [formData,setFormData] = useState({
          server_id: '',
          package_id: '',
          purchase_date: "",
          expiry_date: ""
     })
 
     const [errors,setErrors] = useState({})
 
 
     // OnChange
     const handleChange = (e) =>
     {
      setApi_msg('')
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
      const reg_id = useSelector((state)=>state.crm_authData.reg_id)
      const auth_token = useSelector((state)=>state.crm_authData.token)
      const [api_msg,setApi_msg] = useState('')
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
              reg_id: reg_id,
              client_id: props.assign_client_id,
              server_id: formData.server_id,
              package_id: formData.package_id,
              purchase_date: formData.purchase_date,
              expiry_date: formData.expiry_date
          }
          //console.log('res_body:',res_body)
          const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/assign`,{
            method: 'POST',
            headers: {
              'Content-Type' : 'application/json',
              'x-auth-token' : auth_token
            },
            body: JSON.stringify(res_body)
          })

          const res_data = await response.json()
          //console.log('res_data:',res_data)
          if(res_data.status === 1)
          {
            setFormData({
                server_id: '',
                package_id: '',
                purchase_date: "",
                expiry_date: ""
             })
   
          props.onHide()
          }
          else
          {
            setApi_msg(res_data.data.message)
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
            server_id,
            package_id,
            purchase_date,
            expiry_date
         } = {...formData}
 
         const newErrors = {}

 
         if(server_id === '') {newErrors.server_id = 'Please select the server'}

         if(package_id === '') {newErrors.package_id = 'Please select the package'}
         
         if(purchase_date === '') {newErrors.purchase_date = 'Please select the purchase date'}

         if(expiry_date === '') {newErrors.expiry_date = 'Please select expiry date'}

         return newErrors
 
     }
 
     //Close
     const close_fun = () => 
     {setApi_msg('')
         setFormData({
            server_id: '',
            package_id: '',
            purchase_date: "",
            expiry_date: ""
         })
 
         setErrors({
            server_id: '',
            package_id: '',
            purchase_date: "",
            expiry_date: ""
         })
         props.onHide()
     }

     //Server list
     const server_arr = useGetServerList()

     //Package
     const [packageData,setPackageData] = useState([])

    useEffect(()=>{
          fetchData()
        },[])
    
      const fetchData = async() =>
        {
          try
          {
            const res_data = await GetPackageAPI(auth_token,reg_id);
            if(res_data.status === 1)
            {
              setPackageData(res_data.data)
            }
            else
            {
              setPackageData([])
            }
    
          }
          catch(error)
          {
            console.error('Api error:',error)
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
            Add Server
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
        
          {/* Server */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server <span>*</span>
            </Form.Label>
            <Form.Select name='server_id'
                         className={styles.add_form_input}
                         value={formData.server_id}
                         style={{ color: formData.server_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.server_id === "" ? "13px" : "16px",
                          fontWeight: formData.server_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_id}>
                        <option value='' disabled>Select</option>
                        {
                          server_arr.length !== 0 &&
                          server_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.server_id}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Package */}
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Package <span>*</span>
            </Form.Label>
            <Form.Select name='package_id'
                         className={styles.add_form_input}
                         value={formData.package_id}
                         style={{ color: formData.package_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.package_id === "" ? "13px" : "16px",
                          fontWeight: formData.package_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.package_id}>
                        <option value='' disabled>Select</option>
                        {
                          packageData.length !== 0 &&
                          packageData.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.package_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.package_id}
            </Form.Control.Feedback>
          </Form.Group>

           {/* Purchase Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Purchase Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='purchase_date'
                          className={styles.add_form_input}
                          value={formData.purchase_date}
                          style={{ color: formData.purchase_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.purchase_date === "" ? "13px" : "16px",
                            fontWeight: formData.purchase_date === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.purchase_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.purchase_date}
            </Form.Control.Feedback>
          </Form.Group>

            {/* Expiry Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Expiry Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='expiry_date'
                          className={styles.add_form_input}
                          value={formData.expiry_date}
                          style={{ color: formData.expiry_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.expiry_date === "" ? "13px" : "16px",
                            fontWeight: formData.expiry_date === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.expiry_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.expiry_date}
            </Form.Control.Feedback>
          </Form.Group>


          {
          api_msg !== '' &&
          <p className='error_form_msg'>
           {api_msg}
          </p>
        }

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
    </>
  )
}

export default AssignServerModal
