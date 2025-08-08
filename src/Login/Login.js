import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../styles/Login/Login.module.css'
import { FormControl, FormGroup, FormLabel } from 'react-bootstrap'

//Images
import google_icon from '../assets/google_icon.png'
import linkedin_icon from '../assets/linkedin_icon.png'
import login_logo from '../assets/login_logo.png'

//React Redux
import { useDispatch } from 'react-redux'

import { fname_val,lname_val,reg_id_val,role_val,token_val,role_id_val,resetState } from '../authSlice'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [errors,setErrors] = useState({})
  //local data
  const [formData,setFormData] = useState({
    email: '',
    password: ''
  })

  //OnChange
  const handleChange = (e) =>
  {
    setApi_err('')
    const newData = {...formData};
    const {name,value} = e.target;

    const urlPattern = /https?:\/\/[^\s]+/gi;

    if (urlPattern.test(value)) 
    {
      e.taget.value = ''
      return; // Prevent URL input
    }
    else
    {
        newData[name] = value;
        setFormData(newData)
    }

    //Removing errors
    if(!!errors[name])
    {
      setErrors({
        ...errors,
        [name]: null
      })
    }
  }
  
  //On Submitt
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [api_err,setApi_err] = useState('')
 
  //OnLoad to clear the old data
  useEffect(()=>{
    dispatch(resetState())//clears old state
    dispatch(fname_val(''))
    dispatch(lname_val(''))
    dispatch(reg_id_val(''))
    dispatch(role_val(''))
    dispatch(token_val(''))
    dispatch(role_id_val(''))

    //Clear sessionStorage form data
    sessionStorage.removeItem('add_client');
    sessionStorage.removeItem('add_lead');
  },[])

  const onSubmit_fun = async (e) =>
  {
    const formErrors = validate();

    if(Object.keys(formErrors).length > 0)
    {
      setErrors(formErrors)
    }
    else
    {
      //API
      try
      {
        const res_body = {
          email: formData.email,
          password:formData.password
        }
        //console.log('res_body:',res_body)
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}users/login`,{
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-secret-key': process.env.REACT_APP_SECRET_KEY
          },
          body: JSON.stringify(res_body)
        })
        const res_data = await response.json()
        //console.log('res_data_login:',res_data)
        if(res_data.status === 1)
        {
          //Updating the state in the redux
           dispatch(fname_val(res_data.first_name))
           dispatch(lname_val(res_data.last_name))
           dispatch(reg_id_val(res_data.reg_id))
           dispatch(role_val(res_data.user_role))
           dispatch(role_id_val(res_data.id)) //User Id
           //dispatch(role_val('server_admin'))
           dispatch(token_val(res_data.token))
           if(res_data.user_role === 'onboarding')
           {
            navigate('/new-client-onboardings')
           }
           else if((res_data.user_role === 'manager') ||
           (res_data.user_role === 'teamleader') ||
           (res_data.user_role === 'staff'))//ths will work when from api we get project-manger
          {
            navigate('/pms')
           }
           else if(res_data.user_role === 'sales')
           {
            navigate('/view-leads')
           }
           else if(res_data.user_role === 'server_admin') //Check the user_role name once added in the api
           {
            navigate('/view-clients')
           }
           else
           {
            navigate('/dashboard')
           }
        }
        else if(res_data.status === '0')
        {
          setApi_err(res_data.error)
        }
        else
        {
          setApi_err(res_data.error)
        }
      }
      catch(error)
      {
         console.error('Application error:',error)
      }
    }
  }

  //Validate
  const validate = () =>
  {
    const {
    email,
    password
    } = {...formData}

    const newErrors = {}

    const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
    const email_check = email.match(emailFormat);

    if(email === '') {newErrors.email = 'Please enter email'}

    if(email !== '' && email_check === null) {newErrors.email = 'Please enter valid email'}

    if(password === '') {newErrors.password = 'Please enter the password'}

    return newErrors
  }
  
  //To trigger the button on press of enter
  const submit_btn = useRef(null)

  const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      submit_btn.current.click() //Trigger button click
    }
  }
  return (
    <>
    <section className={styles.login_section}>
      <div className={styles.login_main_div}>
       <div className={styles.login_div}>
        <FormGroup className={styles.login_grp_name}>
          <FormLabel className={styles.login_formlabel}>
            Email
          </FormLabel>
          <FormControl type='email'
                       name='email'
                       placeholder='Enter Email Address'
                       className={styles.login_form_input}
                       value={formData.email}
                       onChange={(e)=>handleChange(e)}
                       onKeyDown={(e)=>onkey_down(e)}
                       isInvalid={!!errors.email}/>
          <FormControl.Feedback type='invalid'>
            {errors.email}
          </FormControl.Feedback>
        </FormGroup>

        <FormGroup className={styles.login_grp_name}>
          <FormLabel className={styles.login_formlabel}>
            Password
          </FormLabel>
          <FormControl type='password'
                       name='password'
                       placeholder='Enter Password'
                       className={styles.login_form_input}
                       value={formData.password}
                       onKeyDown={(e)=>onkey_down(e)}
                       onChange={(e)=>handleChange(e)}
                       isInvalid={!!errors.password}/>
          <FormControl.Feedback type='invalid'>
            {errors.password}
          </FormControl.Feedback>
        </FormGroup>
        {
        api_err !== '' &&
        <p className='error_form_msg'>
          {api_err}
        </p>
       }
        {/* Social media */}
        {/* <>
         <p className={styles.login_social_name}>
         Login With
         </p>

         <div className={styles.login_social_div}>
          <img src={google_icon} alt='crm' className={styles.login_social_icon}/>

          <img src={linkedin_icon} alt='crm' className={styles.login_social_icon}/>
         </div>
        </> */}
       
       
        {/* Button */}
        <button className={styles.login_btn} onClick={(e)=>onSubmit_fun(e)} ref={submit_btn}>
          Login
        </button>
       </div>

      </div>

       {/* Logo */}
       <img src={login_logo} alt='logo' className={styles.login_logo}/>
      </section>
      
    </>
  )
}

export default Login
