import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/Reports/SearchForm.module.css'
import { Col, Dropdown, Form, Row } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetServices from '../../../CustomHooks/useGetServices'
import { GetUserList } from '../../../CommonFunctions/GetUserList'
import Select from 'react-select';
import useGetDepartments from '../../../CustomHooks/useGetDepartments'

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import { format } from 'date-fns'
import { FaCalendarAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function SalesSearchForm() {
  
 const [errors,setErrors] = useState({
    user: '',
    dept: '',
    service: '',
    date_range: ''
 })

 //API
   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
 

 //On Submit
 const auth_token = useSelector((state)=>state.crm_authData.token)
const navigate = useNavigate()
const [clients,setClients] = useState([])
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
        
    //  console.log('user:',userSelectDrp)
    //  console.log('dept:',deptSelectDrp)
    //  console.log('service:',servSelectDrp)
    //  console.log('dateRangeStart:',format(dateRange.start,'dd MMMM yyyy'))
    //  console.log('dateRangeEnd:',format(dateRange.end,'dd MMMM yyyy'))

    //Clear Data
    setUserSelectDrp([])
    setDeptSelectDrp([])
    setServSelectDrp([])
    setDateRange({start: '',end: ''})
     
     setClients([]) //chage on api
     navigate('/sales-report-result')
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

     const newErrors = {}
    
     if(userSelectDrp.length === 0) {newErrors.user = 'Please select users'}

     if(deptSelectDrp.length === 0) {newErrors.dept = 'Please select departments'}

     if(servSelectDrp.length === 0) {newErrors.service = 'Please select services'}

     if(dateRange.start === '' && dateRange.end === '') {newErrors.date_range = 'Please select date range'}

     return newErrors

 }
 
 //Service
 const servcie_arr_val = useGetServices()

 //Department
  const dept_arr_val = useGetDepartments()

 //List of users
              const [userSelectDrp,setUserSelectDrp] = useState([])
              const [user,setUser] = useState([])
              useEffect(()=>{
                getUser()
                getDept()
                getService()
              },[dept_arr_val,servcie_arr_val])
          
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

 //Department
 const [dept_arr,setDept_arr] = useState([])
  const [deptSelectDrp,setDeptSelectDrp] = useState([])
  const getDept = () =>
  {
    if(dept_arr_val.length !== 0)
    {
       const data = dept_arr_val.filter((val)=>val.status !== 0).map((val)=>({
                                        value: val.id,
                                        label: val.department_name
                                      }))
        setDept_arr(data)
    }
    else
    {
        setDept_arr([])
    }
  }

  //Service
 const [serv_arr,setServ_arr] = useState([])
  const [servSelectDrp,setServSelectDrp] = useState([])
  const getService = () =>
  {
    if(servcie_arr_val.length !== 0)
    {
       const data = servcie_arr_val.filter((val)=>val.status !== 0).map((val)=>({
                                        value: val.id,
                                        label: val.service_name
                                      }))
        setServ_arr(data)
    }
    else
    {
        setServ_arr([])
    }
  }

  //Date Range
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  // Function to handle date selection
  const handleEvent = (event, picker) => {
    setDateRange({
      start: picker.startDate,
      end: picker.endDate
    });

    setErrors({
        ...errors,
        date_range: ''
      })

  };

  //Handle Change
  const handleChangeUser = (userSelectDrp) =>
  {
    setUserSelectDrp(userSelectDrp)
    setErrors({
        ...errors,
        user: ''
      })
  }

   const handleChangeDept = (deptSelectDrp) =>
  {
    setDeptSelectDrp(deptSelectDrp)
    setErrors({
        ...errors,
        dept: ''
      })
  }

  const handleChangeServ = (servSelectDrp) =>
  {
    setServSelectDrp(servSelectDrp)
    setErrors({
        ...errors,
        service: ''
      })
  }

   
  return (
    <>
    
     <div className={`${styles.form_table_main_div} mb-4`}>

       {/* User,Dept */}
    <Row>
        <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By User <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={user}
                        value={userSelectDrp}
                        onChange={handleChangeUser}
                        placeholder="Select"
                        className={errors.user !== '' && userSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.user !== '' && userSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.user}
                    </p>
                  }
                  </Form.Group>
        </Col>
         <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By Department <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={dept_arr}
                        value={deptSelectDrp}
                         onChange={handleChangeDept}
                        placeholder="Select"
                        className={errors.dept !== '' && deptSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.dept !== '' && deptSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.dept}
                    </p>
                  }
                  </Form.Group>
        </Col>
    </Row>

    {/* Service,DateRange */}
     <Row>
        <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By Services <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={serv_arr}
                        value={servSelectDrp}
                         onChange={handleChangeServ}
                        placeholder="Select"
                        className={errors.service !== '' && servSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.service !== '' && servSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.service}
                    </p>
                  }
                  </Form.Group>
        </Col>

         <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
             <Form.Label className={styles.add_form_label}>
                   By Date Range <span>*</span>
                    </Form.Label>
        <DateRangePicker onApply={handleEvent} 
                                   //initialSettings={{ startDate: new Date(), endDate: new Date() }}
                                   >
                  <div className={styles.dash_date_range_main_div}>
                   <Form.Control type="text" 
                                className={errors.date_range !== '' && (dateRange.start === '' && dateRange.end === '') ? 
                          styles.dash_date_err
                          :
                          styles.dash_date
                        }
                                placeholder='Select the Date Range'
                                  value={
                                    (dateRange.start !== '' && dateRange.end !== '') ?
                                    `${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`
                                    : ''
                                  }
                                 />
                  <FaCalendarAlt className={styles.dash_cal_icon}/>
        
              </div>
                  </DateRangePicker>
             {
                    errors.date_range !== '' && (dateRange.start === '' && dateRange.end === '') &&
                    <p className='error_form_msg'>
                         {errors.date_range}
                    </p>
                  }
        </Form.Group>
        </Col>
    </Row>
        
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           Filter
        </button>

      
        </div>
    </div>

        

    </>
  )
}

export default SalesSearchForm
