import React, { useState } from 'react'

//Css
import styles from '../styles/Login/Login.module.css'
import { FormControl, FormGroup, FormLabel } from 'react-bootstrap'

//Images
import google_icon from '../assets/google_icon.png'
import linkedin_icon from '../assets/linkedin_icon.png'
import login_logo from '../assets/login_logo.png'

//React Redux
import { useDispatch } from 'react-redux'

import { name_val,token_val,role_val } from '../authSlice'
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
  const onSubmit_fun = (e) =>
  {
    const formErrors = validate();

    if(Object.keys(formErrors).length > 0)
    {
      setErrors(formErrors)
    }
    else
    {
      //Updating the state in the redux
      dispatch(name_val('Preeti'));
      dispatch(token_val('Testing'))
      dispatch(role_val('superadmin'))
      navigate('/dashboard')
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
                       onChange={(e)=>handleChange(e)}
                       isInvalid={!!errors.password}/>
          <FormControl.Feedback type='invalid'>
            {errors.password}
          </FormControl.Feedback>
        </FormGroup>

        {/* Social media */}
        <>
         <p className={styles.login_social_name}>
         Login With
         </p>

         <div className={styles.login_social_div}>
          <img src={google_icon} alt='crm' className={styles.login_social_icon}/>

          <img src={linkedin_icon} alt='crm' className={styles.login_social_icon}/>
         </div>
        </>

        {/* Button */}
        <button className={styles.login_btn} onClick={(e)=>onSubmit_fun(e)}>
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
