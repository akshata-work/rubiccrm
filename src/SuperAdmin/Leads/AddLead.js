import React, { useState } from 'react'

//Css
import styles from '../styles/Leads/AddLead.module.css'
import { Col, Form, Row } from 'react-bootstrap'
import { AddLeadIndustry } from '../../CommonData/AddLeadIndustry'
import Select from 'react-select';
import { AddLeadStatus } from '../../CommonData/AddLeadStatus';
import { useNavigate } from 'react-router-dom';
import CloseModal from '../../CommonModal/CloseModal';

function AddLead() {
    //Industry
    const industry_option = AddLeadIndustry

    //Multiselect Dropdown
    const [selectedOptions, setSelectedOptions] = useState([]);
    const service_data = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' },
        { value: 'option4', label: 'Option 4' },
    ];

    //Lead Status
    const lead_status = AddLeadStatus

    //FormData
    const [formData,setFormData] = useState({
        company_name: '',
        full_name: '',
        email: '',
        mobile_no: '',
        website_url: '',
        industry: '',
        reffered_by: '',
        source: '',
        street: '',
        zip: '',
        city: '',
        state: '',
        lead_status: '',
        lead_tag: '',
        note: ''
    })

    const [errors,setErrors] = useState({})


    // OnChange
    const handleChange = (e) =>
    {
       const {name,value} = e.target
       const newData = {...formData}
       if((name === 'mobile_no') || (name === 'zip'))
        {
            const val = e.target.value.replace(/[^0-9]/g,'')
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
    const navigate = useNavigate()
    const handleSubmit = (e) =>
    {
       e.preventDefault()
       const formerrors = validate()
       if(Object.keys(formerrors).length > 0)
       {
        setErrors(formerrors)
       }
       else
       {
        navigate('/view-leads')
       }
    }

    //Validate
    const validate = () =>
    {
        const {
            company_name,
            full_name,
            email,
            mobile_no,
            website_url,
            industry,
            source,
            street,
            zip,
            city,
            state,
            lead_status,
            lead_tag,
            note
        } = {...formData}

        const newErrors = {}

        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const email_check = email.match(emailFormat);

        const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
        
        if(company_name === '') {newErrors.company_name = 'Please enter the company name'}

        if(full_name === '') {newErrors.full_name = 'Please enter the full name'}

        if(email === '') {newErrors.email = 'Please enter email'}
    
        if(email !== '' && email_check === null) {newErrors.email = 'Please enter valid email'}

        if(mobile_no === '') {newErrors.mobile_no = 'Please enter the mobile no'}

        if(mobile_no !== '' && mobile_no.length < 10) {newErrors.mobile_no = 'Please enter the valid mobile no'}

        if(website_url === '') {newErrors.website_url = 'Please enter the website url'}

        if(website_url !== '' && !urlPattern.test(website_url)) {newErrors.website_url = 'Please enter the valid website url'}

        if(industry === '') {newErrors.industry = 'Please select industry'}

        if(source === '') {newErrors.source = 'Please select the source'}

        if(street === '') {newErrors.street = 'Please enter the street'}

        if(zip === '') {newErrors.zip = 'Please enter the zip'}

        if(zip !== '' && zip.length < 6) {newErrors.zip = 'Please enter the valid zip'}

        if(city === '') {newErrors.city = 'Please enter the city'}

        if(state === '') {newErrors.state = 'Please select state'}

        if(lead_status === '') {newErrors.lead_status = 'Please select lead status'}

        if(lead_tag === '') {newErrors.lead_tag = 'Please select lead tag'}

        if(note === '') {newErrors.note = 'Please enter the note'}

        if(selectedOptions.length === 0) {newErrors.service = 'Please select the services'}
    
        return newErrors

    }

    //Close
    const [close_modal,setClose_modal] = useState(false)

    const close_fun = () =>
    {
        //To check if the formData is not equal to empty
        const isFormDataFilled = Object.values(formData).every(value => value.trim() !== '');

        if(isFormDataFilled || selectedOptions.length !== 0) //If form is filled
        {
            setClose_modal(true)
        }
        else
        {
            navigate('/view-leads')
        }
    }
  return (
    <>
      <div className={styles.add_lead_main_div}>
        {/* Top Bar */}
        <div className={styles.add_top_bar_main_div}>
        <p>
        Create Lead
        </p>

        <div className='d-flex gap-2'>
            {/* Cancel */}
            <button className={styles.add_cancel_save_new_btn}
                    onClick={() => close_fun()}>
                Cancel
            </button>

            {/* Save */}
            <button className={styles.add_save_btn} onClick={(e) => handleSubmit(e)}>
                Save
            </button>
        </div>
        </div>
        {/* End of Top Bar */}

        {/* Divider */}
        <div className={styles.add_divider}></div>

        {/* Form */}
        <div className={styles.add_form_main_div}>
        {/* Lead info */}
        <>
        <p className={styles.add_form_subtitle}>
        Lead Information
        </p>
        <Row className='mb-5'>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Company Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='company_name'
                          placeholder='Enter Company Name'
                          className={styles.add_form_input}
                          value={formData.company_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.company_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.company_name}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Full Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='full_name'
                          placeholder='Enter Full Name'
                          className={styles.add_form_input}
                          value={formData.full_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.full_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.full_name}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Email <span>*</span>
            </Form.Label>
            <Form.Control type='email'
                          name='email'
                          placeholder='Enter Email'
                          className={styles.add_form_input}
                          value={formData.email}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.email}/>
            <Form.Control.Feedback type='invalid'>
                {errors.email}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Mobile No <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='mobile_no'
                          maxLength={10}
                          placeholder='Enter Mobile No'
                          className={styles.add_form_input}
                          value={formData.mobile_no}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.mobile_no}/>
            <Form.Control.Feedback type='invalid'>
                {errors.mobile_no}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Website URL <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='website_url'
                          placeholder='Enter Website URL'
                          className={styles.add_form_input}
                          value={formData.website_url}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.website_url}/>
            <Form.Control.Feedback type='invalid'>
                {errors.website_url}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Industry <span>*</span>
            </Form.Label>
            <Form.Select name='industry'
                         className={styles.add_form_input}
                         value={formData.industry}
                         style={{ color: formData.industry === "" ? "#CBCBCB" : "#1992BC" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry}>
                        <option value='' disabled>Select</option>
              {
                 industry_option.map((val,index)=>{
                    return <option value={val.value}>{val.name}</option>
                 })
              }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.industry}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Reffered By
            </Form.Label>
            <Form.Control type='text'
                          name='reffered_by'
                          placeholder='Enter Reffered By'
                          className={styles.add_form_input}
                          value={formData.reffered_by}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.reffered_by}/>
            <Form.Control.Feedback type='invalid'>
                {errors.reffered_by}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Source <span>*</span>
            </Form.Label>
            <Form.Select name='source'
                         className={styles.add_form_input}
                         value={formData.source}
                         style={{ color: formData.source === "" ? "#CBCBCB" : "#1992BC" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.source}>
                        <option value='' disabled>Select</option>
                        <option value='Source1'>Source1</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.source}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        </>
        {/* End Lead info */}

         {/* Address Information */}
         <>
        <p className={styles.add_form_subtitle}>
        Address Information
        </p>
        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Street <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='street'
                          placeholder='Enter Street'
                          className={styles.add_form_input}
                          value={formData.street}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.street}/>
            <Form.Control.Feedback type='invalid'>
                {errors.street}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          </Row>
          
          <Row className='mb-4'>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            City <span>*</span>
            </Form.Label>
            <Form.Select name='city'
                         className={styles.add_form_input}
                         value={formData.city}
                         style={{ color: formData.city === "" ? "#CBCBCB" : "#1992BC" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.city}>
                        <option value='' disabled>Select</option>
                        <option value='Panjim'>Panjim</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.city}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            State <span>*</span>
            </Form.Label>
            <Form.Select name='state'
                         className={styles.add_form_input}
                         value={formData.state}
                         style={{ color: formData.state === "" ? "#CBCBCB" : "#1992BC" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.state}>
                        <option value='' disabled>Select</option>
                        <option value='Goa'>Goa</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.state}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>


          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Zip Code <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='zip'
                          maxLength={6}
                          placeholder='Enter Zip Code'
                          className={styles.add_form_input}
                          value={formData.zip}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.zip}/>
            <Form.Control.Feedback type='invalid'>
                {errors.zip}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        </>
        {/* End of Address Information */}

        {/* Lead Status */}
        <>
        <p className={styles.add_form_subtitle}>
        Lead Status
        </p>
          <Row className='mb-4'>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service <span>*</span>
            </Form.Label>
            <Select
                isMulti
                options={service_data}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={styles.add_form_multiselect}/>

          {
            errors.service !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.service}
            </p>
          }
          </Form.Group>

          </Col>


          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Status <span>*</span>
            </Form.Label>
            <Form.Select name='lead_status'
                         className={styles.add_form_input}
                         value={formData.lead_status}
                         style={{ color: formData.lead_status === "" ? "#CBCBCB" : "#1992BC" }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.lead_status}>
                        <option value='' disabled>Select</option>
              {
                 lead_status.map((val,index)=>{
                    return <option value={val.value}>{val.name}</option>
                 })
              }
            </Form.Select>

            <Form.Control.Feedback type='invalid'>
                {errors.lead_status}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Tag <span>*</span>
            </Form.Label>
            <Form.Select name='lead_tag'
                         className={styles.add_form_input}
                         value={formData.lead_tag}
                         style={{ color: formData.lead_tag === "" ? "#CBCBCB" : "#1992BC" }}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.lead_tag}>
                        <option value='' disabled>Select</option>
                        <option value='Hot'>Hot</option>
            </Form.Select>
           <Form.Control.Feedback type='invalid'>
               {errors.lead_tag}
           </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        </>
        {/* End of Lead Status*/}

        {/* Description Information */}
        <>
        <p className={styles.add_form_subtitle}>
        Description Information
        </p>
        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='note'
                          placeholder='Enter note'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.note}/>
            <Form.Control.Feedback type='invalid'>
                {errors.note}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          </Row>
          
        </>
        {/* End of Description Information */}
        </div>
        {/* End of Form */}
      </div>
      
      {/* {console.log('selectedServives:',selectedOptions)}
      {console.log('formData:',formData)} */}

      {/* Modal */}
      <CloseModal
        show={close_modal}
        onHide={() => setClose_modal(false)}
        path= "/view-leads"/>
    </>
  )
}

export default AddLead
