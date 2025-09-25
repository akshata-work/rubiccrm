import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import { Form,Row,Col } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetClients from '../../../../CustomHooks/useGetClients'
import useGetAllClients from '../../../../CustomHooks/useGetAllClients'

import useGetServices from '../../../../CustomHooks/useGetServices'
import { AddPayScale } from '../../../../CommonData/AddPayScale'
import useGetServerList from '../../../../CustomHooks/useGetServerList'
import GetPackageAPI from '../../../../CommonFunctions/GetPackageAPI'
import { GetUserList } from '../../../../CommonFunctions/GetUserList'
import ClearData from './ClearData'
import button_loader from '../../../../assets/button_loader.gif'

function AddForm({setAdd_check,client_Id,setToast_show,setApi_del_ter_msg,setColor}) {
  //FormData
  const [formData,setFormData] = useState({
    client_id:'',
    service_name: '',
    server_name: '',
    package_name: '',
    sub_service_id: '',
    pay_cycle: "",
    starting_date: "",
    end_date: '',
    timelines: "",
    cost: "",
    assigned_to: ''
 })

 const [errors,setErrors] = useState({})

 //Server list
const server_arr = useGetServerList()

 const [package_arr,setPackage_arr] = useState([])

 useEffect(()=>{
  setFormData({
    ...formData,
    client_id: client_Id,
  })

  getPackageData()
 },[client_Id])


 //API
   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
 const getPackageData = async() =>
 {
  try
      {
        const res_data = await GetPackageAPI(auth_token,reg_id);
        if(res_data.status === 1)
        {
          setPackage_arr(res_data.data)
        }
        else
        {
          setPackage_arr([])
        }
  
      }
      catch(error)
      {
        console.error('Api error:',error)
      }
 }

 

 // OnChange
 const [clear_check,setClear_check] = useState(true)
  const [sub_service_arr,setSub_service_arr] = useState([]) 
 const getSubService = async(id) =>
  {
    try
    {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/getSubServices/${id}`,{
        method: 'GET',
        headers: {
            'x-secret-key': process.env.REACT_APP_SECRET_KEY
        }
      })

      const res_data = await response.json()
      if(res_data.status === '1')
      {
        setSub_service_arr(res_data.data)
      }
      else
      {
        setSub_service_arr([])
      }
    }
    catch(error)
    {
        console.error('Application errors:',error)
    }
  }
 const handleChange = (e) =>
 {
  setApi_del_ter_msg('')
  
    const {name,value} = e.target
    setClear_check(false)
    const newData = {...formData}
    if(name === 'cost')
        {
            if(value === '')
                {
                    //newData[name] = '';
                    setFormData({
                       ...formData,
                       [name]: ''
                    })
                  return
                }
                else
                {
                  const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                  if ((numericValue.match(/\./g) || []).length > 1) {
                    e.target.value = ''
                    return; // Prevent the change if there's more than one dot
                  }
                  else
                  {
                    //newData[name] = numericValue;
                    setFormData({
                       ...formData,
                       [name]: `₹${numericValue}`
                    })
                  }
    
                }
        }
        else if(name === 'service_name')
        {
          getSubService(value)
          if(value !== 4)
          {
            setFormData({
              ...formData,
              service_name: value,
              sub_service_id: '', //Since on change of the service the sub service shouldn't show first value selected
              server_name: '',
              package_name: '',
            })
          }
          else
          { 
            setFormData({
              ...formData,
              [name]: value,
              sub_service_id: '' //Since on change of the service the sub service shouldn't show first value selected
            })
          }
           
        }
        else if(name === 'starting_date')
        {
          if(errors.end_date !== '')
          {
            setErrors({
               ...errors,
               end_date: ''
            })
          }
          newData[name] = value;
            setFormData(newData) 
        }
        else if(name === 'end_date')
        {
          if(errors.starting_date !== '')
          {
            setErrors({
               ...errors,
               starting_date: ''
            })
          }
          newData[name] = value;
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
        client_id:formData.client_id,
        service_name: formData.service_name,
        ...(formData.service_name === '4' && {
          server_name: formData.server_name,
          package_name: formData.package_name,
        }),
        sub_service_id: formData.sub_service_id,
        pay_cycle: formData.pay_cycle,
        starting_date: formData.starting_date,
        end_date: formData.end_date, 
        timelines: formData.timelines !== '' ? formData.timelines : '-',
        cost: formData.cost.replace('₹',''),
        assigned_to: formData.assigned_to
      }
      console.log('res_body:',res_body)
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/add`,{
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json',
          'x-auth-token' : auth_token
        },
        body: JSON.stringify(res_body)
      })

      const res_data = await response.json()
      console.log('res_data:',res_data)
      if(res_data.status === '1')
      {
        setFormData({
            client_id:'',
            service_name: '',
            server_name: '',
            package_name: '',
            sub_service_id: '',
            pay_cycle: "",
            starting_date: "",
            end_date: '',
            timelines: "",
            cost: "",
            assigned_to: "",
         })
         setSave_check(false)
         setToast_show(true)
         setApi_del_ter_msg(res_data.message)
         setColor('green')
         setAdd_check(true) //list gets updated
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
        client_id,
        service_name,
        server_name,
        package_name,
        sub_service_id,
        pay_cycle,
        starting_date,
        end_date,
        cost,
        assigned_to
     } = {...formData}

     const newErrors = {}


     if(client_id === '') {newErrors.client_id = 'Please select the client name'}

     if(service_name === '') {newErrors.service_name = 'Please select the service name'}

     if(service_name === '4' && server_name === '') {newErrors.server_name = 'Please select the server name'}
     
     if(service_name === '4' && package_name === '') {newErrors.package_name = 'Please select the package name'}

     if(sub_service_id === '') {newErrors.sub_service_id = 'Please select the sub service'}

     if(pay_cycle === '') {newErrors.pay_cycle = 'Please select the pay cycle'}

      if((starting_date !== '') && (end_date !== '') && (starting_date > end_date))
      {
        newErrors.starting_date = 'Start date cannot be a date after end date.Choose valid start date'
      }
     

     if((end_date !== '') && (starting_date !== '') && (starting_date === end_date))
      {
        newErrors.end_date = 'Start and End date cannot be same.Choose different end date'
      }


     if(cost === '' || cost === '.' || 
        cost === '₹.' || cost === '₹')
    {newErrors.cost = 'Please enter the cost'}

    if(assigned_to === '') {newErrors.assigned_to = 'Please select assigned to'}

     return newErrors

 }

 //Close
 const [clear_modal,setClear_modal] = useState(false)
 const close_fun = () => 
 {
  setApi_del_ter_msg('')
     
      if(!clear_check)
                       {
                         setClear_modal(true)
                       }
    
 }

//Clients
const client_arr = useGetAllClients()

//Service
 const service_arr_data = useGetServices()
        const [servcie_arr,setServcie_arr] = useState([])
        useEffect(()=>{
              if(service_arr_data.length !== 0)
              {
                const filter_data = service_arr_data.filter((val)=>val.is_parent === 1)
               //console.log('filter_data:',filter_data)
               setServcie_arr(filter_data)
              }
            },[service_arr_data])



//Pay Cycle
const pay_cycle_arr = AddPayScale


 //List of users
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
                              setUser(res_data.data)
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

  return (
    <>
    <Row>
      <Col md={4}>
        {/* name */}
        <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client Name <span>*</span>
            </Form.Label>
            <Form.Select name='client_id'
                         className={styles.add_form_input}
                         value={formData.client_id}
                         style={{ color: formData.client_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.client_id === "" ? "13px" : "16px",
                          fontWeight: formData.client_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client_id}>
                        <option value='' disabled>Select</option>
                        {
                          client_arr.length !== 0 ?
                          client_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.company_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.client_id}
            </Form.Control.Feedback>
          </Form.Group>
      </Col>

      <Col md={4}>
       {/* service */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Name <span>*</span>
            </Form.Label>
            <Form.Select name='service_name'
                         className={styles.add_form_input}
                         value={formData.service_name}
                         style={{ color: formData.service_name === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.service_name === "" ? "13px" : "16px",
                          fontWeight: formData.service_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_name}>
                        <option value='' disabled>Select</option>
                        {
                          ((servcie_arr.length !== 0) &&
                        (servcie_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                          servcie_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.service_name}
            </Form.Control.Feedback>
          </Form.Group>
      </Col>

       <Col md={4}>
        {/* Sub Services */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Sub Services <span>*</span>
            </Form.Label>
            <Form.Select name='sub_service_id'
                         className={styles.add_form_input}
                         value={formData.sub_service_id}
                         style={{ color: formData.sub_service_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.sub_service_id === "" ? "13px" : "16px",
                          fontWeight: formData.sub_service_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.sub_service_id}>
                        <option value='' disabled>Select</option>
                        {
                          sub_service_arr.length !== 0 ?
                          sub_service_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.sub_service_id}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
    </Row>
       
          {
            formData.service_name === '4' &&
            <Row>
              <Col md={6}>
               <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Server Name <span>*</span>
            </Form.Label>
            <Form.Select name='server_name'
                         className={styles.add_form_input}
                         value={formData.server_name}
                         style={{ color: formData.server_name === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.server_name === "" ? "13px" : "16px",
                          fontWeight: formData.server_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.server_name}>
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
                {errors.server_name}
            </Form.Control.Feedback>
          </Form.Group>
              </Col>

              <Col md={6}>
              <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Package Name <span>*</span>
            </Form.Label>
            <Form.Select name='package_name'
                         className={styles.add_form_input}
                         value={formData.package_name}
                         style={{ color: formData.package_name === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.package_name === "" ? "13px" : "16px",
                          fontWeight: formData.package_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.package_name}>
                        <option value='' disabled>Select</option>
                        {
                          package_arr.length !== 0 ?
                          package_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.package_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.package_name}
            </Form.Control.Feedback>
          </Form.Group>
              </Col>
            </Row>
          }
       
       <Row>
       <Col md={4}>
         {/* Pay Cycle */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Pay Cycle <span>*</span>
            </Form.Label>
            <Form.Select name='pay_cycle'
                         className={styles.add_form_input}
                         value={formData.pay_cycle}
                         style={{ color: formData.pay_cycle === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.pay_cycle === "" ? "13px" : "16px",
                          fontWeight: formData.pay_cycle === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.pay_cycle}>
                        <option value='' disabled>Select</option>
                        {
                          pay_cycle_arr.length !== 0 ?
                          pay_cycle_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.pay_cycle}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={4}>
        {/* Starting Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Starting Date
            </Form.Label>
            <Form.Control type='date'
                          name='starting_date'
                          min={new Date().toISOString().split("T")[0]}
                          className={styles.add_form_input}
                          value={formData.starting_date}
                          style={{ color: formData.starting_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.starting_date === "" ? "13px" : "16px",
                            fontWeight: formData.starting_date === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.starting_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.starting_date}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={4}>
        {/* End Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            End Date
            </Form.Label>
            <Form.Control type='date'
                          name='end_date'
                          min={formData.starting_date !== '' ? 
                              new Date(formData.starting_date).toISOString().split("T")[0] :
                              new Date().toISOString().split("T")[0]}
                          className={styles.add_form_input}
                          value={formData.end_date}
                          style={{ color: formData.end_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.end_date === "" ? "13px" : "16px",
                            fontWeight: formData.end_date === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.end_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.end_date}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={4}>
         {/* Timelines */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Timelines
            </Form.Label>
            <Form.Control type='text'
                          name='timelines'
                          placeholder='Enter Timelines'
                          className={styles.add_form_input}
                          value={formData.timelines}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
        </Col>

        <Col md={4}>
        {/* Cost */}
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
        </Col>

        <Col md={4}>
         {/* Assigned To */}
        <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Assigned to <span>*</span>
            </Form.Label>
            <Form.Select name='assigned_to'
                         className={styles.add_form_input}
                         value={formData.assigned_to}
                         style={{ color: formData.assigned_to === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.assigned_to === "" ? "13px" : "16px",
                          fontWeight: formData.assigned_to === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.assigned_to}>
                        <option value='' disabled>Select</option>
                         {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.assigned_to}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
       </Row>
        
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`}
                style={{pointerEvents : save_check ? 'none' : 'auto'}} 
                onClick={(e)=>handleSubmit(e)}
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

        {/* Modal */}
        {
          clear_modal &&
          <ClearData
          show={clear_modal}
          onHide={()=>setClear_modal(false)}
          setFormData={setFormData}
          setErrors={setErrors}
          setClear_check={setClear_check}/>
        }
    </>
  )
}

export default AddForm
