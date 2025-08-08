import React, { useEffect } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { GetServerList } from '../GetServerList';
import GetServerPackageDetails from './GetServerPackageDetails';
import ClearAddDataModal from './ClearAddDataModal';
import button_loader from '../../../assets/button_loader.gif'

function EditModal(props) {

  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const auth_token = useSelector((state)=>state.crm_authData.token)

   //FormData
   const [formData,setFormData] = useState({
    server_id: '',
    package_name: '',
    space_gb: '',
    bandwidth_gb: '',
    cost: '',
   })

   const [errors,setErrors] = useState({})

  useEffect(()=>{
   getPackage_details()
  },[props.edit_id])

  const getPackage_details = async() =>
  {
    const res_data = await GetServerPackageDetails(props.edit_id,auth_token,reg_id)
    //console.log('res_data_edit:',res_data)
    if(res_data.status === '1')
    {
      const data = res_data.data
      setFormData({
        server_id: data.server_id !== 'undefined' && data.server_id !== null ? data.server_id : '',
        package_name: data.package_name !== 'undefined' && data.package_name !== null ? data.package_name : '',
        space_gb: data.space_gb !== 'undefined' && data.space_gb !== null ? data.space_gb : '',
        bandwidth_gb: data.bandwidth_gb !== 'undefined' && data.bandwidth_gb !== null ? data.bandwidth_gb : '',
        cost: data.cost !== 'undefined' && data.cost !== null ? `₹${data.cost}` : '',
      })
    }
  }
       
       
           // OnChange
           const [clear_check,setClear_check] = useState(true)
           const handleChange = (e) =>
           {
            props.setApi_del_msg('')
            
              const {name,value} = e.target
              setClear_check(value !== '' ? false : true)
              const newData = {...formData}
              if(name === 'cost')
              {
                  if(value === '')
                      {
                          newData[name] = '';
                         setFormData(newData) 
                        return
                      }
                      else
                      {
                        const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                        if ((numericValue.match(/\./g) || []).length > 1) 
                       {
                          e.target.value = ''
                          return; // Prevent the change if there's more than one dot
                        }
                        else
                        {
                          newData[name] = `₹${numericValue}`;
                          setFormData(newData) 
                        }
          
                      }
              }
              else if((name === 'space_gb') || (name === 'bandwidth_gb'))
                {
                  const val = e.target.value.replace(/[^0-9]/g, "");
                  newData[name] = val;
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
           const [save_check,setSave_check] = useState(false)
           const handleSubmit = async (e) =>
           {
              e.preventDefault()
              setSave_check(true)
              props.setApi_del_msg('')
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
                  server_id: formData.server_id,
                  package_name: formData.package_name,
                  space_gb: formData.space_gb,
                  bandwidth_gb: formData.space_gb,
                  cost: formData.cost.replace('₹',''),
                }
                //console.log('res_body:',res_body)
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/package/edit/${props.edit_id}?reg_id=${reg_id}`,{
                  method: 'PUT',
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
                server_id: '',
                package_name: '',
                space_gb: '',
                bandwidth_gb: '',
                cost: '',
               })
               setSave_check(false)
               props.setToast_show(true)
               props.setApi_del_msg('Updated Successfully')
               props.setColor('green')
               props.onHide()
                }
                else
                {
                  setSave_check(false)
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
                server_id,
                package_name,
                space_gb,
                bandwidth_gb,
                cost,
               } = {...formData}
       
               const newErrors = {}
  
       
               if(server_id === '') {newErrors.server_id = 'Please select the server name'}
      
               if(package_name === '') {newErrors.package_name = 'Please enter the package name'}
      
               if(space_gb === '') {newErrors.space_gb = 'Please enter the space'}
  
               if(bandwidth_gb === '') {newErrors.bandwidth_gb = 'Please enter the bandwidth'}
  
               if(cost === '' || cost === '.' || cost === '₹' || cost === '₹.') 
                {newErrors.cost = 'Please enter the cost'}
  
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
  
  
    //Server Name
    const [serverList,setServerList] = useState([])
    useEffect(()=>{
      getServerListData()
    },[])
  
    const getServerListData = async() =>
    {
      const res_data = await GetServerList(auth_token,reg_id)
      //console.log('res_data:',res_data)
      if(res_data.status === 1)
      {
        setServerList(res_data.data)
      }
      else
      {
        setServerList([])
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
            Add Package
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server Name <span>*</span>
            </Form.Label>
            <Form.Select name='server_id'
                         className={styles.add_form_input}
                         value={formData.server_id}
                         style={{ color: formData.server_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.server_id === "" ? "13px" : "16px",
                          fontWeight: formData.server_id === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_id}>
                        <option value='' disabled>Select</option>
                        {
                          serverList.length !== 0 ?
                          serverList.map((val,index) => {
                            return <option value={val.id} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.server_id}
            </Form.Control.Feedback>
          </Form.Group>

           <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
              Package Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                                    name='package_name'
                                    placeholder='Enter Package Name'
                                    className={styles.add_form_input}
                                    value={formData.package_name}
                                    onChange={(e)=> handleChange(e)}
                                    isInvalid={!!errors.package_name}/>
                      <Form.Control.Feedback type='invalid'>
                          {errors.package_name}
                      </Form.Control.Feedback>
                    </Form.Group>

      
                    <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Space (in GB) <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                         name='space_gb'
                         className={styles.add_form_input}
                         value={formData.space_gb}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.space_gb}/>
            <Form.Control.Feedback type='invalid'>
                {errors.space_gb}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Bandwidth (in GB) <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                         name='bandwidth_gb'
                         className={styles.add_form_input}
                         value={formData.bandwidth_gb}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.bandwidth_gb}/>
            <Form.Control.Feedback type='invalid'>
                {errors.bandwidth_gb}
            </Form.Control.Feedback>
          </Form.Group>

       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Cost <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='cost'
                          placeholder='Enter Cost'
                          className={styles.add_form_input}
                          value={formData.cost}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.cost}/>
            <Form.Control.Feedback type='invalid'>
                {errors.cost}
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
               'Save'
               } 
        </button>

        <button className={styles.close_btn} onClick={()=>close_fun()}>
           Cancel
        </button>
        </div>
      </Modal.Body>
      
    </Modal>

    {
                          close_modal &&
                          <ClearAddDataModal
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

export default EditModal
