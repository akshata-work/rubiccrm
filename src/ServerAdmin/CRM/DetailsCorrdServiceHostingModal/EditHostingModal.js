import React, { useEffect,useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CRM/AddClient.module.css'
import { Form, Modal } from 'react-bootstrap';

import { AddPayScale } from '../../../CommonData/AddPayScale';
import GetPackageAPI from '../../../CommonFunctions/GetPackageAPI';
import { useSelector } from 'react-redux';
import useGetServerList from '../../../CustomHooks/useGetServerList';
import { format } from 'date-fns';

function EditHostingModal(props) {
    //console.log('hosting_data:',props.hosting_data)
    //Token 
          const auth_token = useSelector((state)=>state.crm_authData.token)
          const reg_id = useSelector((state)=>state.crm_authData.reg_id)
        
            //package data
            useEffect(()=>{
                getFetchData()
            },[])
            
            const [packageData,setPackageData] = useState([])
            const getFetchData = async() =>
            {
                try
                     {
                       const res_data = await GetPackageAPI(auth_token,reg_id)
                       //console.log('res_data:',res_data)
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
            
            // Form
            
            //Get PayScale
            const pay_cycle_arr = AddPayScale
            //Add service
            const [localData,setLocaldata] = useState({
                service_name: '',
                server_id: '', //Doubt about server type
                package_id: '',
                purchase_date: '',
                expiry_date: '',
                   })
           
                   const [errors,setErrors] = useState({})
           
                   useEffect(()=>{
                       if(props.edit_id !== '')
                       {
                        //console.log('edit id:',props.edit_id)
                           const data = props.hosting_data.filter((val) => val.id === props.edit_id)
                           //console.log('hostingdata:',data)
                           setLocaldata({
                               service_name: 'Hosting',
                               server_id: data[0].server_id,
                               package_id: data[0].package_id,
                               purchase_date: format(new Date(data[0].purchase_date),'yyyy-MM-dd'),
                               expiry_date: format(new Date(data[0].expiry_date),'yyyy-MM-dd'),
                           })
                           
                       }
                   },[props.edit_id])
           
        
            //OnChange
            const handleChange = (e) =>
                {
                    const {name,value} = e.target
                    const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
             
                     if(urlPattern.test(value))
                     {
                       setLocaldata({
                        ...localData,
                        [name]: ''
                       })
                     }
                     else
                     {
                        setLocaldata({
                            ...localData,
                            [name]: value
                           })
                       }
             
                          //Clearing the errors
                      if (!!errors[name]) {
                         setErrors({
                            ...errors,
                            [name]: null
                         });
                     }
                }
            
            //Cancel Form
           const cancel_fun = () =>
            {
                 setErrors({
                    server_id: '',
                    package_id: '',
                    purchase_date: '',
                    expiry_date: '',
                 })
                 props.onHide()
            }
            // End of Form
        
            // Save
            const save_fun = () =>
            {
                const formErrors = validateForm()
            if (Object.keys(formErrors).length > 0) //If returning true than submits
            {
                setErrors(formErrors)
            }
            else
            {
              
    
                props.onHide()
            } 
                } 
            
        
            const validateForm = () => {
                const {
                    server_id,
                    package_id,
                    purchase_date,
                    expiry_date,
                } = localData
         
                const newErrors = {}
         
                if(localData.server_id === '')
                {
                 newErrors.server_id = 'Please select server'
                }
    
                if(localData.package_id === '')
                {
                 newErrors.package_id = 'Please select package'
                }
         
                if(purchase_date === '')
                {
                 newErrors.purchase_date = 'Please select purchase date'
                }
         
                if(expiry_date === '')
                {
                 newErrors.expiry_date = 'Please select expiry date'
                }
         
                return newErrors
             };
            
        
            //Server name
            const server_arr = useGetServerList()
        
  return (
    <>
      <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className={styles.service_modal}>
           
            <Modal.Body>
            <div className={styles.hosting_details_form_div}>
                      <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Service <span>*</span>
                          </Form.Label>
                          <Form.Control name='service_name'
                                        className={styles.add_form_input}
                                        value='Hosting'
                                        style={{ pointerEvents: 'none'}}/>
                                                  
                        </Form.Group>
                        </div>

                      <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Server <span>*</span>
                          </Form.Label>
                          <Form.Select name='server_id'
                                       className={styles.add_form_input}
                                       value={localData.server_id}
                                       style={{ color: localData.server_id === "" ? "#CBCBCB" : "#000000",
                                        fontSize: localData.server_id === "" ? "13px" : "16px",
                                        fontWeight: localData.server_id === "" ? "300px" : "400", }}
                                       onChange={(e)=> handleChange(e)}
                                      isInvalid={!!errors.server_id}
                                        >
                                      <option value='' disabled>Select</option>
                                      {
                                        server_arr.length !== 0 ?
                                        server_arr.map((val,index)=>{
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
                        </div>

                        <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Package <span>*</span>
                          </Form.Label>
                          <Form.Select name='package_id'
                                       className={styles.add_form_input}
                                       value={localData.package_id}
                                       style={{ color: localData.package_id === "" ? "#CBCBCB" : "#000000",
                                        fontSize: localData.package_id === "" ? "13px" : "16px",
                                        fontWeight: localData.package_id === "" ? "300px" : "400", }}
                                       onChange={(e)=> handleChange(e)}
                                      isInvalid={!!errors.package_id}
                                        >
                                      <option value='' disabled>Select</option>
                                      {
                                        packageData.length !== 0 ?
                                        packageData.map((val,index)=>{
                                          return <option value={val.id} key={index}>{val.package_name}</option>
                                        })
                                        :
                                        <option value='' disabled>0 Data</option>
                                      }
                          </Form.Select>
                          <Form.Control.Feedback type='invalid'>
                                  {errors.package_id}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </div>
              
                        <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Purchase Date <span>*</span>
                          </Form.Label>
                          <Form.Control type='date'
                                        name='purchase_date'
                                        min={new Date().toISOString().split("T")[0]}
                                        className={styles.add_form_input}
                                        value={localData.purchase_date}
                                        style={{ color: localData.purchase_date === "" ? "#CBCBCB" : "#000000",
                                          fontSize: localData.purchase_date === "" ? "13px" : "16px",
                                          fontWeight: localData.purchase_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                        onChange={(e)=> handleChange(e)}
                                       isInvalid={!!errors.purchase_date}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.purchase_date}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </div>

                        <div>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Expiry Date <span>*</span>
                          </Form.Label>
                          <Form.Control type='date'
                                        name='expiry_date'
                                        min={new Date().toISOString().split("T")[0]}
                                        className={styles.add_form_input}
                                        value={localData.expiry_date}
                                        style={{ color: localData.expiry_date === "" ? "#CBCBCB" : "#000000",
                                          fontSize: localData.expiry_date === "" ? "13px" : "16px",
                                          fontWeight: localData.expiry_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                        onChange={(e)=> handleChange(e)}
                                       isInvalid={!!errors.expiry_date}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.expiry_date}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </div>
                       
            </div>
                          
        {/* End of Form */}

        <div className={styles.service_add_btn_main_div}>
        <button className={`${styles.service_save_btn} tbl_add_btn`} 
                onClick={(e)=>save_fun(e)}
                >
           Edit
        </button>

        <button className={styles.service_close_btn} 
                onClick={()=>cancel_fun()}
                >
           Close
        </button>
        </div>
            </Modal.Body>
            
          </Modal>
    </>
  )
}

export default EditHostingModal
