import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Quotation/CreateQuotation.module.css'
import { Col, Form, Row, Table } from 'react-bootstrap'

import { IoMdCloseCircleOutline } from "react-icons/io";
import { useLocation, useNavigate } from 'react-router-dom';
import CloseModal from '../../CommonModal/CloseModal';

//Icons
import { MdCurrencyRupee } from "react-icons/md";

//Image
import logo_img from '../../assets/logo.png'
import useGetServices from '../../CustomHooks/useGetServices';
import useGetClients from '../../CustomHooks/useGetClients';
import { useSelector } from 'react-redux';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import Scrolltop from '../../CommonComponents/Scrolltop';
import GetQuotationAPI from './GetQuotationAPI';
import Loader from '../../CommonComponents/Loader';
import { AddGST } from '../../CommonData/AddGST';
import button_loader from '../../assets/button_loader.gif'
import { GetClientDetailAPI } from '../CRM/GetClientDetailAPI';
import { StateList } from '../../CommonData/StateList';
import { QuotationDiscount } from '../../CommonData/QuotationDiscount';
import { CountryList } from '../../CommonData/CountryList';

function EditQuotation() {
    //FormData
        const [formData,setFormData] = useState({
            client_id: '',
            client_name: '',
            date: '',
            addr: '',
            validity_date: '',
            item:[
                {
                    service: '',
                    quantity: '',
                    rate: '',
                    amount:''
                }
            ],
            estimate: '',
            discount: '',//yes,no
            discount_amt: 5,//Discount percentage
            gst_percentage: 18,
            note: '',
            term_condition: '',
        })


             //Errors
                const [errors,setErrors] = useState({
                    client_id: '',
                    client_name: '',
                    date: '',
                    addr: '',
                    validity_date: '',
                    item:[
                        {
                           service: '',
                            quantity: '',
                            rate: '',
                            amount:''
                        }
                    ],
                    estimate: '',
                    discount: '',
                    discount_amt: '',
                    gst_percentage: '',
                    term_condition: '',
                })
            
        
      //Get Client
      const client_details_arr = useGetClients()
      //console.log('client_details:',client_details)
  
      //GST
      const gst_arr = AddGST
      const discount_arr = QuotationDiscount
        //Calling the details api
        const location = useLocation()
        const navigate = useNavigate()
        const [quotationId,setQuotationId] = useState()
        useEffect(()=>{
            if(location.state !== null)
            {
              const {edit_id_val} = location.state;
              if(edit_id_val !== '')
              {
                get_quotation_fun(edit_id_val)
                setQuotationId(edit_id_val)
              }
            }
            else
            {
              navigate('/view-quotations')
            }
           },[location])
        
        //Token
           const auth_token = useSelector((state) => state.crm_authData.token)
           const [loading,setLoading] = useState(false)
        const get_quotation_fun = async (id) =>
        {
           const res_data = await GetQuotationAPI(id,auth_token)
           //console.log('res_data:',res_data)
           if(res_data.status === '1')
           {
            const data_quotation = res_data.data.quotation
            const data_items = res_data.data.items
            //console.log('data_items:',data_items)
            setFormData({
                client_id: data_quotation.client_id !== 'undefined' && data_quotation.client_id !== null ? data_quotation.client_id.toString() : '',
                client_name: data_quotation.client_name !== 'undefined' && data_quotation.client_name !== null ? data_quotation.client_name : '',
                date: data_quotation.quotation_date !== 'undefined' && data_quotation.quotation_date !== null ? data_quotation.quotation_date : '',
                addr: data_quotation.address !== 'undefined' && data_quotation.address !== null ? data_quotation.address : '',
                validity_date: data_quotation.validity_date !== 'undefined' && data_quotation.validity_date !== null ? data_quotation.validity_date : '',
                item: data_items && data_items.length !== 0 ? 
                      data_items.map((val)=>({
                        service: val.item_name !== 'undefined' && val.item_name !== null ? val.item_name : '',
                        quantity: val.quantity !== 'undefined' && val.quantity !== null ? val.quantity : '',
                        rate: val.rate !== 'undefined' && val.rate !== null ? val.rate : '',
                        amount: val.amount !== 'undefined' && val.amount !== null ? val.amount : '',
                     })) 
                     : {
                      service: '',
                      quantity: '',
                      rate: '',
                      amount:''
                     },
                estimate: data_quotation.includes_gst !== 'undefined' && data_quotation.includes_gst !== null ? 
                          data_quotation.includes_gst ? 'yes' : 'no' 
                          : '',
                discount: data_quotation.discount ? 'yes' : 'no', //This is the discount percentage is there means yes else no
                discount_amt : data_quotation.discount ? data_quotation.discount : 5, //This is the discount percentage
                gst_percentage: data_quotation.includes_gst === true ? data_quotation.gst_percentage : 18,
                note: data_quotation.note !== 'undefined' && data_quotation.note !== null ? data_quotation.note : '',
                term_condition: data_quotation.terms !== 'undefined' && data_quotation.terms !== null ? data_quotation.terms : '',
            })
            
            setErrors({
              ...errors,
              item: (data_items && data_items.length !== 0) ?
                    data_items.map((val)=>({
                      service: '',
                      quantity: '',
                      rate: '',
                      amount:''
                    })) : [{
                      service: '',
                      quantity: '',
                      rate: '',
                      amount:''
                    }]
            })
            setLoading(true)
           }
           else
           {
            navigate('/view-quotations')
           }
        }

     //OnChange
      const [clear_check,setClear_check] = useState(true)
       const state_arr = StateList
          const getState = (state_id,country_id) =>
                     {
                           if(state_arr.length !== 0)
                             {
                             const state_arr_filter = state_arr.find((val)=>val.country_id === country_id.toString())
                       if(state_arr_filter)
                       {
                        const state_id_arr = state_arr_filter.state_list.map((val)=>val.value === state_id.toString())
                        if(state_id_arr)
                        {
                         return state_id_arr.name
                        }
                       }
                       else
                       {
                         return ''
                       }   
                       }
                       else
                       {
                         return ''
                       }
                     }
             
                      const country_arr = CountryList
                         const get_country = (id) =>
                         {
                            if(country_arr.length !== 0)
                                 {
                                   const result = country_arr.find((val)=>val.value === id.toString())
                                   if(result)
                                   {
                                     return result.name
                                   }
                                 }
                         }
     const handleChange = async(e) =>
      {
        setApi_err('')
          const {name,value} = e.target
          setClear_check(value !== '' ? false : true)
          const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
          if(urlPattern.test(value))
            {
              setFormData({
                ...formData,
                [name]: ''
            })
            }
            else
          {
            if(name === 'client_id')
            {
              if(client_details_arr.length !== 0)
              {
                 const res_data = await GetClientDetailAPI(parseInt(value),auth_token);
                 //console.log('data:',res_data)
                 if (res_data.status === "1") 
                  {
                   const data = res_data.data;
                   setFormData({
                     ...formData,
                     [name]: value,
                     client_name:
                       data.contacts && data.contacts.length !== 0
                         ? data.contacts[0].full_name
                         : data.company_name
                         ? data.company_name
                         : "",
                     addr: `${data.street ? data.street : ''},${(data.country) ? get_country(data.country) : ""},${((data.state) && (data.country)) ? getState(data.state,data.country) : ""},${data.city ? data.city : ''}`,
                   });
                 }
                  else {
                   setFormData({
                     ...formData,
                     [name]: value,
                   });
                 }
                   
              }
            }
            else if(name === 'date')
        {
          if(errors.validity_date !== '')
          {
            setErrors({
               ...errors,
               validity_date: ''
            })
          }
          setFormData({
              ...formData,
              [name]: value
          })
        }
        else if(name === 'validity_date')
        {
          if(errors.date !== '')
          {
            setErrors({
               ...errors,
               date: ''
            })
          }
         setFormData({
              ...formData,
              [name]: value
          })
        }
            else
            {
               setFormData({
              ...formData,
              [name]: value
          })
            }
           
          }
        
          //Checking errors
          if(!!errors[name])
          {
              setErrors({
                  ...errors,
                  [name]: null
              })
          }
      }
      
      //Multiple form
      //Add Form
      const add_form_fun = () =>
      {
          setFormData({
              ...formData,
              item: [
                  ...formData.item,
                  {
                      service: '',
                      quantity: '',
                      rate: '',
                      amount:''
                  }
              ]
          })
  
          //Setting empty error
          setErrors({
              ...errors,
              item: [
                  ...errors.item,
                  {
                    service: '',
                      quantity: '',
                      rate: '',
                      amount:''
                  }
              ]
          })
      }
  
      //Delete form
      const delete_form = (id) =>
      {
          if(formData.item.length !== 1)
          {
         setFormData({
          ...formData,
          item: formData.item.filter((val,index)=> id !== index)
         })
      }
      }
  
      //OnChange
      const handleChange_multiForms = (e,id) =>
      {
        setApi_err('')
          const {name,value} = e.target
          setClear_check(value !== '' ? false : true)
          const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
          if(urlPattern.test(value))
            {
              setFormData({
                ...formData,
                [name]: ''
            })
            }
            else
            {
              if((name === 'rate'))
                {
                    if(value === '')
                        {
                            //newData[name] = '';
                            setFormData({
                                ...formData,
                                item: formData.item.map((form_val,index)=>
                                    id === index ? {...form_val,[name]: ''} : form_val
                                )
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
                            setFormData({
                                ...formData,
                                item: formData.item.map((form_val,index)=>
                                    id === index ? {...form_val,
                                                     [name]: numericValue,
                                                      amount: (form_val.quantity * numericValue).toFixed(2)} : form_val
                                )
                            })
                          }
            
                        }
                }
                else if(name === 'quantity')
                  {
                      const val = e.target.value.replace(/[^0-9.]/g,'')
                      //newData[name] = val;
                      if ((val.match(/\./g) || []).length > 1) {
                       e.target.value = ''
                       return; // Prevent the change if there's more than one dot
                     }
                     else
                     {
                       setFormData({
                         ...formData,
                         item: formData.item.map((form_val,index)=>
                             id === index ? {...form_val,
                                             [name]: val,
                                             amount: (val * form_val.rate).toFixed(2)} : form_val
                         )
                     })
                  }
                     }
           else
           {
              setFormData({
                  ...formData,
                  item: formData.item.map((form_val,index)=>
                      id === index ? {...form_val,[name]: value} : form_val
                  )
              })
           }
          }
  
  
               //Clearing the errors
               if (errors.item && errors.item[id]?.[name]) {
                  setErrors({
                      ...errors,
                      item: errors.item.map((form_val, index) =>
                          id === index ? { ...form_val, [name]: '' } : form_val
                      )
                  });
              }
      }
  
      //Get Total  Amount
      const get_sub_total_amt = () =>
      {
        if(formData.discount === 'yes')
      {
        const total = formData.item.reduce((sum,val) => val.amount !== '' && val.amount !== '.' ? sum + parseFloat(val.amount) : sum,0).toFixed(2)
        const discount = (parseInt(formData.discount_amt) / 100) * total; // 10% of total
        const finalAmount = total - discount;
        return finalAmount.toFixed(2)
      }
      else
      {
        
        const total = formData.item.reduce((sum,val) => val.amount !== '' && val.amount !== '.' ? sum + parseFloat(val.amount) : sum,0).toFixed(2)
        return total
      }
      }
      
       //Get Gst amount
  const gst_amt = () =>
  {
    const amount = get_sub_total_amt()
    const gst_total = (parseFloat(amount) * parseInt(formData.gst_percentage))/100
    return gst_total.toFixed(2)
  }

      const get_total_amt = () =>
        {
          if(formData.estimate === 'yes')
            { 
              const amount = get_sub_total_amt()
              const gst = (amount * formData.gst_percentage) / 100;
              const total = parseFloat(amount) + parseFloat(gst);
              return total.toFixed(2);
            }
          else
          {
            const amount = get_sub_total_amt()
            return amount
          }
        }
     
           

      //Save Form
      const [api_err,setApi_err] = useState('')
      //Toast
      const [toast_show,setToast_show] = useState(false)
      const [color,setColor] = useState('')
      const reg_id = useSelector((state)=>state.crm_authData.reg_id)
      const [save_check,setSave_check] = useState(false)
      const save_fun = async () =>
      {
        setSave_check(true)
        if(validateForm())
        {
          const res_body = {  
           client_id: formData.client_id,
           reg_id: reg_id,
           client_name: formData.client_name,
           address: formData.addr,
           quotation_date: formData.date,
           validity_date: formData.validity_date,
           includes_gst: formData.estimate === 'yes' ? true : false,
           ...(formData.discount === 'yes' && {
          discount: formData.discount_amt.toString(), 
         discount_amt: get_sub_total_amt()
         }),
           ...(formData.estimate === 'yes' && {
            gst_percentage: formData.gst_percentage
           }),  
           note: formData.note,
           terms: formData.term_condition,
          subtotal: get_sub_total_amt(),
           total: get_total_amt(),
           items: formData.item.map((val,index)=>({
             service_id: 0,//By default since we are making the Item as text feild
             item_name: val.service,
             quantity: val.quantity,
             unit: 'nos', //Told to hardcode
             rate: val.rate,
             amount: val.amount
           }))
          }
          console.log('res_body:',res_body)
          const response = await fetch(`${process.env.REACT_APP_BASE_URL}quotation/edit/${quotationId}`,{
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
            setSave_check(false)
            navigate('/view-quotations')
          }
          else
          {
            setSave_check(false)
            setToast_show(true);
            setApi_err(res_data.message)
            setColor('red')
          }
        }
        else
        {
          setSave_check(false)
        }
      }
      
      //Validation
      const validateForm = () =>
      {
          const newErrors = {
              client_id: formData.client_id ? '' : 'Select the company name',
              client_name: formData.client_name ? '' : 'Enter the client name',
               date: (formData.date === '') ? 
              'Date is required' :
              ((formData.date !== '') &&(formData.validity_date !== '') && (formData.date > formData.validity_date)) ?
              "Date cannot be a date after end date.Choose valid date"
              : '',
              addr: formData.addr ? '' : 'Enter the address',
              validity_date: formData.validity_date ? '' : 'Select the validity date',
              ...((formData.validity_date !== '') && (formData.date !== '') && (formData.date === formData.validity_date) && {
                validity_date : 'Quotation Date and Validity Date cannot be same.Please choose different date'
              }),
              item:formData.item.map((val)=>({
                  service: val.service ? '' : 'Enter item name',
                  quantity: val.quantity === '' || val.quantity === '.' ? 'Enter the quantity' : '',
                  rate:  val.rate === '' || val.rate === '.' ? 'Enter the rate' : '',
  
              })),
              estimate: formData.estimate ? '' : 'Select above options',
              discount: formData.discount ? '' : 'Select above options',
              term_condition: formData.term_condition ? '' : 'Enter the terms & condition',
          }
  
          setErrors(newErrors);
  
          // Check if there are no errors
          return Object.values(newErrors).every( //every returns tru if the conditon are met condition is value === ''
              (value) =>
                  value === '' || // For single fields it checks that there is no error meaning the value is ''
                  (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                      Object.values(item).every((val) => val === '')
                  )) // For arrays like coordination_info and service_info
          );
      }
      //Close Form 
      const [close_modal,setClose_modal] = useState(false)
      const close_fun = () =>
      {
         //To check if the formData is not equal to empty
      //    const isFormDataFilled = Object.values(formData).every( //every returns tru if the conditon are met condition is value === ''
      //     (value) =>
      //         value !== '' || // For single fields it checks that there is no error meaning the value is ''
      //         (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
      //             Object.values(item).every((val) => val !== '')
      //         )) // For arrays like coordination_info and service_info
      // );
  
      // if(isFormDataFilled)
       if((clear_check))
      {
         //  setClose_modal(true)
        navigate('/view-quotations')
      }
      else
      {
          // navigate('/view-quotations')
        setClose_modal(true)
      }
      }
     
  return (
    <>
    {
        loading ?
        <>
      <div className={styles.create_main_div}>
         {/* Top Bar */}
         <div className={styles.add_top_bar_main_div}>
        <p className={styles.create_title}>
        Edit Estimate/Quotation
        </p>

        <div className='d-flex gap-2'>
            
            <button className={`${styles.add_cancel_save_new_btn} tbl_filter_btn`}
                    onClick={()=>close_fun()}>
                Cancel
            </button>

            
            <button className={`${styles.add_save_btn} tbl_add_btn`}
                    style={{pointerEvents : save_check ? 'none' : 'auto'}}
                    onClick={()=>save_fun()}>
               {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               } 
            </button>
        </div>
        </div>
        {/* End of Top Bar */}

        {/* Form */}
        {/* Client Info */}
        <>
        {/* Client Name & Date */}
        <Row>
        <Col md={4}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Company <span>*</span>
            </Form.Label>
            <Form.Select name='client_id'
                         className={styles.add_form_input}
                         style={{ color: formData.client_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.client_id === "" ? "13px" : "16px",
                          fontWeight: formData.client_id === "" ? "300px" : "400",}} 
                         value={formData.client_id}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.client_id}
                         >
                        <option value='' disabled>Select</option>
                        <option value='0'>NA</option>
                        {
                          client_details_arr.length !== 0 ?
                          client_details_arr.map((val,index)=>{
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
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='client_name'
                          placeholder='Enter Client Name'
                          className={styles.add_form_input}
                          value={formData.client_name}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.client_name}
                           />
            <Form.Control.Feedback type='invalid'>
                {errors.client_name}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        
        <Col md={4}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                         min={new Date().toISOString().split("T")[0]}
                          name='date'
                          className={styles.add_form_input}
                          value={formData.date}
                          style={{ color: formData.date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.date === "" ? "13px" : "16px",
                            fontWeight: formData.date === "" ? "300px" : "400",}}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.date}
                           />
            <Form.Control.Feedback type='invalid'>
                {errors.date}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        </Row>

         {/* Address & Validty Date */}
         <Row>
         <Col md={6}>
        <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Address <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='addr'
                          placeholder='Enter Address'
                          className={styles.add_form_input}
                          value={formData.addr}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.addr}
                           />
            <Form.Control.Feedback type='invalid'>
                {errors.addr}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
         
        <Col md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Validity Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          min={formData.date !== '' ? 
                              new Date(formData.date).toISOString().split("T")[0] :
                              new Date().toISOString().split("T")[0]}
                          name='validity_date'
                          className={styles.add_form_input}
                          value={formData.validity_date}
                          style={{ color: formData.validity_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.validity_date === "" ? "13px" : "16px",
                            fontWeight: formData.validity_date === "" ? "300px" : "400",}}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.validity_date}
                           />
            <Form.Control.Feedback type='invalid'>
                {errors.validity_date}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        </Row>

        {/* Multiple Form */}
         <Table responsive className={styles.create_tbl}>
         <thead>
        <tr>
          <th>S.N</th>
          <th>Item</th>
          <th>Quantity</th>
          <th>Rate</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {
            formData.item.map((val,index)=>{
                return  <tr key={index}>
                <td>
                  {index + 1}
                </td>
                <td>
                <Form.Group>
                  <Form.Control as='textarea'
                                rows={1}
                                name='service'
                                placeholder='Enter Item Name'
                                className={`${styles.add_form_input} h-auto`}
                                value={val.service}
                                onChange={(e)=> handleChange_multiForms(e,index)}
                                 isInvalid={!!errors.item[index].service}/>
                  <Form.Control.Feedback type='invalid' className='text-start'>
                      {errors.item[index].service}
                  </Form.Control.Feedback>
                </Form.Group>
                </td>

                <td>
                <Form.Group>
                  <Form.Control type='text'
                                name='quantity'
                                placeholder='0'
                                className={styles.add_form_input}
                                value={val.quantity}
                                onChange={(e)=> handleChange_multiForms(e,index)}
                                 isInvalid={!!errors.item[index].quantity}
                                 />
                  <Form.Control.Feedback type='invalid' className='text-start'>
                      {errors.item[index].quantity}
                  </Form.Control.Feedback>
                </Form.Group>
                </td>

                <td>
                <Form.Group className={styles.create_item_rate_amt_grp}>
                  <Form.Control type='text'
                                name='rate'
                                placeholder='0.00'
                                className={`${styles.add_form_input} text-end`}
                                value={val.rate}
                                onChange={(e)=> handleChange_multiForms(e,index)}
                                 isInvalid={!!errors.item[index].rate}
                                 />
                  <Form.Control.Feedback type='invalid' className='text-start'>
                      {errors.item[index].rate}
                  </Form.Control.Feedback>
                  <MdCurrencyRupee className={styles.create_item_rupee}/>
                </Form.Group>
                </td>

                <td>
                    <div className='d-flex gap-3 align-items-center'>
                <Form.Group  className={styles.create_item_rate_amt_grp}>
                  <Form.Control type='text'
                                readOnly
                                name='amount'
                                placeholder='0.00'
                                className={`${styles.add_form_input} text-end`}
                                value={val.amount}/>
                  <MdCurrencyRupee className={styles.create_item_rupee}/>
                </Form.Group>

                {/* Close Icon */}
                <IoMdCloseCircleOutline className={styles.delete_multiform} 
                                        onClick={()=>delete_form(index)}/>
                </div>
                </td>

              </tr>
            })
        }
       
       
      </tbody>
         </Table>

         {/* Add Button */}
         <button className={styles.create_add_btn} onClick={()=>add_form_fun()}>
         + Add Item
         </button>

         {/* End of MultiForm */}
         
          {/* Discount */}
                  <>
                  <p className={styles.create_radio_text}>
                  Does your Estimate include Discount?
                  </p>
                  
                  <div className={styles.create_radio_gst_main_div}>
                  <div className={styles.create_radio_div}>
                  <Form.Check 
                     type='radio'
                     name='discount'
                     value='yes'
                     label='Yes'
                     checked={formData.discount === 'yes'}
                     onChange={(e)=>handleChange(e)}
                     />
         
                   <Form.Check 
                     type='radio'
                     name='discount'
                     value='no'
                     label='No'
                     checked={formData.discount === 'no'}
                     onChange={(e)=>handleChange(e)}
                   />
                  </div>
                  
                  {
                   formData.discount === 'yes' &&
                   <>
                  {/* Gst percentage */}
                  <Form.Group className={styles.add_form_grp}>
                     <Form.Label className={styles.add_form_label}>
                     Discount <span>*</span>
                     </Form.Label>
                     <Form.Select name='discount_amt'
                                  className={styles.create_gst_div}
                                  style={{ color: formData.discount_amt === "" ? "#CBCBCB" : "#000000",
                                   fontSize: formData.discount_amt === "" ? "13px" : "16px",
                                   fontWeight: formData.discount_amt === "" ? "300px" : "400", }} 
                                  value={formData.discount_amt}
                                  onChange={(e)=> handleChange(e)}
                                  isInvalid={!!errors.discount_amt}>
                                 <option value='' disabled>Select</option>
                                 {
                                   discount_arr.length !== 0 ?
                                   discount_arr.map((val,index)=>{
                                     return <option value={val.value} key={index}>{val.name}</option>
                                   })
                                   :
                                   <option value='' disabled>0 Data</option>
                                 }
                     </Form.Select>
                     <Form.Control.Feedback type='invalid'>
                         {errors.discount_amt}
                     </Form.Control.Feedback>
                   </Form.Group>
                   </>
                  }
                  </div>
                  
                  {
                     errors.discount !== '' &&
                     <p className='error_form_msg'>
                       {errors.discount}
                     </p>
                  }
                  </>
                  
         {/* GST */}
         <>
         <p className={styles.create_radio_text}>
         Does your Estimate include GST?
         </p>
         
         <div className={styles.create_radio_gst_main_div}>
                  <div className={styles.create_radio_div}>
                  <Form.Check 
                     type='radio'
                     name='estimate'
                     value='yes'
                     label='Yes'
                     checked={formData.estimate === 'yes'}
                     onChange={(e)=>handleChange(e)}
                     />
         
                   <Form.Check 
                     type='radio'
                     name='estimate'
                     value='no'
                     label='No'
                     checked={formData.estimate === 'no'}
                     onChange={(e)=>handleChange(e)}
                   />
                  </div>
                  
                  {
                   formData.estimate === 'yes' &&
                   <>
                  {/* Gst percentage */}
                  <Form.Group className={styles.add_form_grp}>
                     <Form.Label className={styles.add_form_label}>
                     GST <span>*</span>
                     </Form.Label>
                     <Form.Select name='gst_percentage'
                                  className={styles.create_gst_div}
                                  style={{ color: formData.gst_percentage === "" ? "#CBCBCB" : "#000000",
                                   fontSize: formData.gst_percentage === "" ? "13px" : "16px",
                                   fontWeight: formData.gst_percentage === "" ? "300px" : "400", }} 
                                  value={formData.gst_percentage}
                                  onChange={(e)=> handleChange(e)}
                                  isInvalid={!!errors.gst_percentage}
                                  >
                                 <option value='' disabled>Select</option>
                                 {
                                   gst_arr.length !== 0 ?
                                   gst_arr.map((val,index)=>{
                                     return <option value={val.value} key={index}>{val.name}</option>
                                   })
                                   :
                                   <option value='' disabled>0 Data</option>
                                 }
                     </Form.Select>
                     <Form.Control.Feedback type='invalid'>
                         {errors.gst_percentage}
                     </Form.Control.Feedback>
                   </Form.Group>
                   </>
                  }
                  </div>
                  
         
         {
            errors.estimate !== '' &&
            <p className='error_form_msg'>
              {errors.estimate}
            </p>
         }
         </>

         {/* Sub Total */}
         <div className={styles.create_total_main_div}>
            <div className={styles.create_total_amt_div}>
                <p className={styles.create_total_amt_title}>
                Sub Total : ₹
                </p>

                <p className={styles.create_total_amt_title}
                   style={{ color: get_sub_total_amt() === '0.00' ? "#CBCBCB" : "#000000" }}>
                 {get_sub_total_amt()}
                </p>
            </div>
         </div>

         {/* GST Amount */}
                   {
                   formData.estimate === 'yes' &&
                  <div className={styles.create_total_main_div}>
                     <div className={styles.create_total_amt_div}>
                         <p className={styles.create_total_amt_title}>
                         GST Amount : ₹
                         </p>
         
                         <p className={styles.create_total_amt_title}
                            style={{ color: get_sub_total_amt() === '0.00' ? "#CBCBCB" : "#000000" }}>
                          {gst_amt()}
                         </p>
                     </div>
                  </div>
                 }

         {/* Total */}
         <div className={styles.create_total_main_div}>
            <div className={styles.create_total_amt_div}>
                <p className={styles.create_total_amt_title}>
                Total : ₹
                </p>

                <p className={styles.create_total_amt_title}
                   style={{ color: get_total_amt() === '0.00' ? "#CBCBCB" : "#000000" }}>
                 {get_total_amt()}
                </p>
            </div>
         </div>

         {/* Note */}
         <div className='mt-3'>
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note
            </Form.Label>
            <Form.Control type='text'
                          name='note'
                          placeholder='Enter Note'
                          className={styles.add_form_input}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          />
          </Form.Group>

          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Term & Condition <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='term_condition'
                          placeholder='Enter Term & Condition'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.term_condition}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.term_condition}
                           />
            <Form.Control.Feedback type='invalid'>
                {errors.term_condition}
            </Form.Control.Feedback>
          </Form.Group>
         </div>
         
        </>

        <div className={styles.create_power_logo_main_div}>
          <p>
          Powered by 
          </p>
          <img src={logo_img} alt='rubiq' className={styles.create_powered_logo_img}/>
        </div>
      </div>


      {/* footer */}
      <Scrolltop/>
     
     {/* Modal */}
     <CloseModal 
     show={close_modal}
     onHide={()=>setClose_modal(false)}
     path='/view-quotations'
     name='quotation'
     />

      {/* Toast */}
        <MessageToast
              show={toast_show}
              setShow={setToast_show}
              api_msg={api_err}
        color={color}/>
     
{/* {console.log('formData:',formData)}
{console.log('errors:',errors)} */}
        </>
        :
        <Loader/>
    }
    
    </>
  )
}

export default EditQuotation
