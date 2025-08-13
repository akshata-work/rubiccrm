import React, { lazy, useEffect, useRef, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CRM/AddClient.module.css'
import { Col, Form, Row,InputGroup, Table } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'

import Select from 'react-select';
import useGetIndustries from '../../CustomHooks/useGetIndustries'
import useGetSources from '../../CustomHooks/useGetSources'
import { useSelector } from 'react-redux'
import { AddStatusCRM } from '../../CommonData/AddStatusCRM'


//Icons
import { IoSearch } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { AddPayScale } from '../../CommonData/AddPayScale'
import Scrolltop from '../../CommonComponents/Scrolltop'
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast'
import useGetServices from '../../CustomHooks/useGetServices'
import useGetServerList from '../../CustomHooks/useGetServerList'
import GetPackageAPI from '../../CommonFunctions/GetPackageAPI'
import Loader from '../../CommonComponents/Loader'
import { FaCheck } from "react-icons/fa6";
import { GetLeadsAPIData } from '../Leads/GetLeadsAPIData'
import { GetUserList } from '../../CommonFunctions/GetUserList'
import button_loader from '../../assets/button_loader.gif'
import useDesignation from '../../CustomHooks/useDesignation'
import { GetStatesList } from '../../CommonFunctions/GetStatesList';
import useCountries from '../../CustomHooks/useCountries';



const CloseModal = lazy(()=>import('../../CommonModal/CloseModal')) 
const AddServices = lazy(()=>import('./ServiceModal/AddServices')) 
const EditServices = lazy(()=>import('./ServiceModal/EditServices')) 

function AddClient() {

    const desg_data = useDesignation()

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
        coordination_info:[
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ],
        services: '',
        service_info:[],
        hosting_info:[],
        street: '',
        zip: '',
        city: '',
        country: '1',//By defaulte India slected
        state: '',
        status: '',
        meeting_of_minutes: '',
        remarks: '',
        assigned_to_local_storage: ''
        })
       
        //Getting the data from the leads
        const location = useLocation()
        const [lead_id,setLead_id] = useState('')
        useEffect(()=>{
         if(location.state !== null)
         {
          const {leadId} = location.state;
          if(leadId !== '')
          {
            setLead_id(leadId)
            getLeadData(leadId)
          }
         }
        },[location])

        const getLeadData = async(id) =>
        {
          const res_data = await GetLeadsAPIData(id,auth_token)
          //console.log('res_data_leads_details:',res_data)
          if(res_data.status === '1')
          {
            const data = res_data.data.lead
            //console.log('data:',data)
            setFormData({
              ...formData,
              company_name: data.company_name !== 'undefined' && data.company_name !== null ? data.company_name : '',
              industry_type: data.industry_id !== 'undefined' && data.industry_id !== null ? data.industry_id : '',
              website_url: data.website_url !== 'undefined' && data.website_url !== null ? data.website_url : '',
              mobile_no: data.mobile_number !== 'undefined' && data.mobile_number !== null ? data.mobile_number : '',
              email: data.email !== 'undefined' && data.email !== null ? data.email : '',
              source: data.source_id !== 'undefined' && data.source_id !== null ? data.source_id : '',
              street: data.street !== 'undefined' && data.street !== null ? data.street : '',
              zip: data.zipcode !== 'undefined' && data.zipcode !== null ? data.zipcode : '',
              city: data.city !== 'undefined' && data.city !== null ? data.city : '',
              state: (() => {
  if (data.state) {
    getStates(data.country); // Call the function
    return data.state;      // Assign the value
  }
  else
  {
    //When state is null
    getStates(data.country ? data.country : '1'); // Call the function
    return '';      // Assign the value
  }
})(),
              country: data.country !== 'undefined' && data.country !== null ? data.country : '',
            })
          }
        }

        const [selectedOptions, setSelectedOptions] = useState([]);

                //List of users
                       const [user,setUser] = useState([])
                       const [reffer_user,setReffer_user] = useState([])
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
                                       setReffer_user(res_data.data)
                                     }
                                     else 
                                     {
                                       setUser([])
                                       setReffer_user([])
                                     }
                                   }
                                   catch(error)
                                   {
                                      console.error('API error:',error)
                                   }
                       }

    const [errors,setErrors] = useState({
        company_name: '',
        industry_type: '',
        website_url: '',
        mobile_no: '',
        email: '',
        source: '',
        referred_by: '',
        refer_name: '',
        coordination_info:[
            {
                full_name: '',
                email: '',
                phone: '',
                designation: '',
            }
        ],
        services: '',
        street: '',
        zip: '',
        city: '',
        state: '',
        country: '',
        assigned_to: '',
        status: '',
        meeting_of_minutes: '',
    })
   
     //Get Local STorage
     useEffect(()=>{
      //console.log('sessionStorageClient:',sessionStorage.getItem('add_client'))
      const stored_data = sessionStorage.getItem('add_client')
      if(stored_data !== null)
      {
         try {
      const parsedData = JSON.parse(stored_data);
      //console.log('parsedData:',parsedData)
      setFormData(parsedData);
      getStates(parsedData.country)
      //Setting assigned to data
      setSelectedOptions(parsedData.assigned_to.length !== 0 ? parsedData.assigned_to : getUser())

      //Set errors for coordination point
      setErrors(({
        ...errors,
        coordination_info: parsedData.coordination_info.length !== 0 ?
                           parsedData.coordination_info.map((val)=>({
                              full_name: '',
                              email: '',
                              phone: '',
                              designation: '',
                           }))
                           :
                           {
                            full_name: '',
                            email: '',
                            phone: '',
                            designation: '',
                           }

      }))
    } catch (error) {
      console.error("Error parsing sessionStorage data:", error);
    }
      }
      else
      {
        if(location.state === null)
        {
          getStates(formData.country)
        }
        
      }
     },[])

     //States
   const [state_arr,setState_arr] = useState([])
   const getStates = async(country_id) =>
   {
     if(country_id)
    {
      const state_arr_filter = await GetStatesList(auth_token,country_id)
      //console.log('state_arr_filter:',state_arr_filter)
      setState_arr(state_arr_filter)
      
    }
   }

   //Country
   const country_arr = useCountries()

    //  Multiselect dropdown
    const onHandleChangeAssign = (selectedOptions) =>
    {
       setSelectedOptions(selectedOptions)

       //Just to store in the local Storage
       setFormData((prevData) => {

                     const updatedData = {
        ...prevData,
        assigned_to: selectedOptions
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));

      return updatedData;})
    }

    //OnChange

    const [clear_check,setClear_check] = useState(true)
    const handleChange = async(e) =>
    {
        const {name,value} = e.target
        setClear_check(value !== '' ? false : true)
        const updatedFormData = {...formData}
        const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

        if(name !== 'website_url')
        {
          if(urlPattern.test(value))
          {
            setFormData({
              ...formData,
              [name]: ''
           })

           //To store in local storage
           updatedFormData[name] = '';
          }
          else
          { 
        if((name === 'phone_no') || (name === 'mobile_no') || 
           (name === 'number_employee') || (name === 'zip'))
         {
             const val = e.target.value.replace(/[^0-9]/g,'')
             //newData[name] = val;
             setFormData({
                ...formData,
                [name]: val
             })

               //To store in local storage
           updatedFormData[name] = val;
         }
         else if(name === 'referred_by')
        {
            if(value === '0')
            {
              setFormData({
                ...formData,
                [name]: value
             })

            }
            else
            {
              setFormData({
                ...formData,
                [name]: value,
                refer_name: ''
             })
             
               //To store in local storage
           updatedFormData["refer_name"] = '';
            }
              //To store in local storage
           updatedFormData[name] = value;
        }
        else if(name === 'country')
    {
      const state_arr_filter = await GetStatesList(auth_token,value)
      //console.log('state_arr_filter:',state_arr_filter)
     setState_arr(state_arr_filter)
      
      setFormData({
                ...formData,
                country: value,
                state: ''
             })
      //To store in local storage
           updatedFormData[name] = value;
           updatedFormData['state'] = '';
    }
         else
         {
             //newData[name] = value;
             setFormData({
                ...formData,
                [name]: value
             })

             //To store in local storage
           updatedFormData[name] = value;
         }
        }
        }
        else
        {
          setFormData({
            ...formData,
            [name]: value
         })

         //To store in local storage
           updatedFormData[name] = value;
        }
 
         //Clearing errors
         if(!!errors[name])
         {
             setErrors({
                 ...errors,
                 [name]: null
             })
         }
    //Storing in sessionStorage
    sessionStorage.setItem('add_client', JSON.stringify(updatedFormData));
    }

    //Add_forms
    const handleChange_multiForms = (e,form_name,id) =>
    {
       const {name,value} = e.target
       setClear_check(value !== '' ? false : true)
       const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
       
       if(form_name === 'coordination')
       {

      //  if(urlPattern.test(value))
      //   {
      //     setFormData((prevData)=>({
      //       ...prevData,
      //       coordination_info: prevData.coordination_info.map((form_val,index)=>
      //           id === index ? {...form_val,[name]: ''} : form_val
      //       )
      //     }))
      //   }
      //   else
      //   {
      //   if(name === 'phone')
      //    {
      //     const val = e.target.value.replace(/[^0-9]/g,'')
      //     setFormData((prevData)=>({
      //       ...prevData,
      //       coordination_info: prevData.coordination_info.map((form_val,index)=>
      //           id === index ? {...form_val,[name]: val} : form_val
      //       )
      //     }))
      //     }
      //    else
      //    {
      //      setFormData((prevData)=>({
      //       ...prevData,
      //       coordination_info: prevData.coordination_info.map((form_val,index)=>
      //           id === index ? {...form_val,[name]: value} : form_val
      //       )
      //       }))
      //    }
      //   }

      setFormData((prevData) => {
      // Compute updated coordination_info
      const updatedCoordination = prevData.coordination_info.map((form_val, index) => {
        if (id === index) {
          if (urlPattern.test(value)) {
            return { ...form_val, [name]: '' };
          } else if (name === 'phone') {
            return { ...form_val, [name]: value.replace(/[^0-9]/g, '') };
          } else {
            return { ...form_val, [name]: value };
          }
        }
        return form_val;
      });

      const updatedData = {
        ...prevData,
        coordination_info: updatedCoordination,
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));

      return updatedData;
    });
         //Clearing the errors
         if (errors.coordination_info && errors.coordination_info[id]?.[name]) {
            setErrors((prevData) => ({
                ...prevData,
                coordination_info: prevData.coordination_info.map((form_val, index) =>
                    id === index ? { ...form_val, [name]: '' } : form_val
                )
            }));
        }
       }
      
    }
    
    //Add Forms
   const add_form_fun = (form_name) =>
   {
    if(form_name === 'coordination')
    {
       setFormData((prevData)=>({
        ...prevData,
        coordination_info: [
            ...prevData.coordination_info,
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ]
       }))

       //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        coordination_info: [
            ...prevErrors.coordination_info,
            {
                full_name: '',
                email: '',
                phone: '',
                designation: '',
            }
        ]
    }));
    }
   }

   //Cancel Form
   const cancel_form_fun = (form_name,id) =>
   {
    if(form_name === 'coordination')
    {
      if(formData.coordination_info.length !== 1)
      {
        setFormData((prevData)=>{
          // ...prevData,
          // coordination_info: prevData.coordination_info.filter((val,index)=>index!==id)
          const updatedData = {
        ...prevData,
        coordination_info: prevData.coordination_info.filter((val,index)=>index!==id),
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));
       return updatedData;
        })

         

        setErrors((prevData)=>({
          ...prevData,
          coordination_info: prevData.coordination_info ? 
                            prevData.coordination_info.filter((val,index)=>index!==id) : []
        }))

      }
    }
   }
    // End of Add Forms
  

    //Submitt
     const auth_token = useSelector((state)=>state.crm_authData.token)
    //Acess reg_id
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const navigate = useNavigate()
    const [api_err,setApi_err] = useState('')
    const [color,setColor] = useState('')
    //Toast
    const [toast_show,setToast_show] = useState(false)
    const [service_check,setService_check] = useState(false)
    const [save_check,setSave_check] = useState(false)
    const save_fun = async () =>
    {
      setSave_check(true) //Check the save
      setService_check(false)
        if (validateForm()) //If returning true than submits
        {
          // if((formData.service_info.length !== 0 || formData.hosting_info.length !== 0) && service_save)
          if((formData.service_info.length !== 0 || formData.hosting_info.length !== 0))
          {
            
          const res_body = {
              reg_id: parseInt(reg_id),
              company_name: formData.company_name,
              industry_type: formData.industry_type,
              website_url: formData.website_url,
              email: formData.email,
              mobile_no: formData.mobile_no,
              phone_no: formData.phone_no,
              no_of_employees: formData.number_employee !== '' ? parseInt(formData.number_employee) : 0,
              //annual_revenue: formData.annual_revenue.replace('₹',''),
              gst_no: formData.gst_no,
              source: formData.source,
              referred_by: formData.referred_by,
              referrer_name: formData.refer_name,
              street: formData.street,
              city: formData.city,
              state: formData.state,
              country: formData.country, //Uncomment oce added in api
              pincode: formData.zip,
              assigned_to: selectedOptions.map((val)=>val.value).toString(),
              lead_id: lead_id !== '' ? lead_id : 0,
              minutes_of_meeting: formData.meeting_of_minutes,
              remarks: formData.remarks,
              current_revenue: get_total_cost('total'),
              contact_persons: formData.coordination_info,
              services: formData.service_info.map((val)=>({
                  service_name: val.service_name,
                  sub_service_id: val.sub_service_id,
                  pay_cycle: val.pay_cycle,
                  starting_date: val.starting_date,
                  end_date: val.end_date,
                  timelines: val.timelines,
                  cost: val.cost.replace('₹',''),
                  assigned_to: val.assigned_to
                })),
                hostings: formData.hosting_info.map((val)=>({ //Time been pass this way later need to change
                  service_name: val.service_name,
                  server_id: val.server_id,
                  package_id: val.package_id,
                  pay_cycle: val.pay_cycle,
                  starting_date: val.starting_date,
                  end_date: val.end_date,
                  timelines: val.timelines,
                  cost: val.cost.replace('₹',''),
                  assigned_to: val.assigned_to
                })),
              status: formData.status //commented timebeing
          }
          //console.log('res_body:',res_body)
          try
          {
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/add`,{
              method: 'POST',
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
              setSave_check(false) //enabling save
              //Clearing local Storage of form
              sessionStorage.removeItem('add_client');
             navigate(lead_id !== '' ? '/view-leads' : '/view-clients')
            }
            else
            {
              setSave_check(false) //enabling save
              setToast_show(true);
              setApi_err(res_data.error)
              setColor('red')
            }
          }
          catch(error)
          {
            console.error('Application error:',error)
          }
        }
        else
        {
          setService_check(true) //Service are not added
        }
        } 
        else
        {
          setSave_check(false) //enabling save
        }
    }

    const validateForm = () => {
        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const urlPattern = /^(https?:\/\/)?(www\.)?[\w\-]+\.[a-z]{2,}(\/[^\s]*)?$/i;  // 'i' flag added for case
        const newErrors = {
            company_name: formData.company_name ? '' : 'Company name is required',
            industry_type: formData.industry_type ? '' : 'Industry type is required',
            website_url: formData.website_url !== '' &&  !urlPattern.test(formData.website_url) ?
                          'Valid website url is needed' : '',
            mobile_no: formData.mobile_no === '' ? 'Mobile No is required' : 
                       formData.mobile_no !== '' && formData.mobile_no.length < 10 ? 'Valid Mobile No is required' : '',
            email: formData.email === '' ? 'Email is required' : 
                   formData.email !== '' && formData.email.match(emailFormat) === null ? 'Valid Email is required' : '',
            phone_no: formData.phone_no !== '' && formData.phone_no.length < 10 ? 'Valid Phone is required' : '',
            source: formData.source ?  '' : 'Source is required',
            coordination_info: formData.coordination_info.map((info) => ({
                full_name: info.full_name ? '' : 'Full name is required',
                email: info.email === '' ? 'Email is required' : 
                       info.email !== '' && info.email.match(emailFormat) === null ? 'Valid Email is required' : '',
                phone: info.phone === '' ? 'Phone is required' : info.phone !== '' && info.phone.length < 10 ? 'Valid Phone is required' : '',
                designation: info.designation ? '' : 'Designation is required',
            })),
            services: (formData.service_info.length === 0 && formData.hosting_info.length === 0)  ? 
                      setService_check(true) : '',
            street: formData.street ? '' : 'Street is required',
            zip: formData.zip === '' ? 'Zip Code is required' : 
                 formData.zip !== '' && formData.zip.length < 6 ? 'Valid Zip Code is required' : '',
            city: formData.city ? '' : 'City is required',
            state: formData.state ? '' : 'State is required',
            country: formData.country ? '' : 'Country is required',
            assigned_to: selectedOptions.length !== 0 ? '' : 'Assigned to is required',
            status: formData.status ? '' : 'Status is required',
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

    //Total Cost
    const get_total_cost = (name) =>
    {
       if(name === 'service')
       { 
        const total_service = formData.service_info.reduce((sum, amt) => amt.cost !== '' && amt.cost !== '.' && amt.cost !== '₹.' && amt.cost !== '₹' ? 
        sum + parseFloat(amt.cost.replace('₹','')) : 
        sum, 0).toFixed(2);
        return total_service
       }
       else if(name === 'hosting')
       {
        const total_host = formData.hosting_info.reduce((sum, amt) => amt.cost !== '' && amt.cost !== '.' && amt.cost !== '₹.' && amt.cost !== '₹' ? 
        sum + parseFloat(amt.cost.replace('₹','')) : 
        sum, 0).toFixed(2);
        return total_host
       }
       else
       {
        const total_service = formData.service_info.reduce((sum, amt) => amt.cost !== '' && amt.cost !== '.' && amt.cost !== '₹.' && amt.cost !== '₹' ? 
        sum + parseFloat(amt.cost.replace('₹','')) : 
        sum, 0).toFixed(2);

        const total_host = formData.hosting_info.reduce((sum, amt) => amt.cost !== '' && amt.cost !== '.' && amt.cost !== '₹.' && amt.cost !== '₹' ? 
        sum + parseFloat(amt.cost.replace('₹','')) : 
        sum, 0).toFixed(2);
        
        const total = parseFloat(total_service) + parseFloat(total_host)
        return total
       }
        
    }

    //Close Modal
    const [close_modal,setClose_modal] = useState(false)
     const close_fun = () =>
     {
        //if(CheckFeild(formData) || selectedOptions.length === 0) //all feilds are empty
        if((clear_check) &&
           (formData.service_info.length === 0) &&
           (formData.hosting_info.length === 0) && 
           selectedOptions.length === 0)
        {
          //Clearing local Storage of form
              sessionStorage.removeItem('add_client');
        navigate(lead_id !== '' ? '/view-leads' : '/view-clients')
        }
        else
        {
          setClose_modal(true)
        }
     }
 
     //Industry
     const industry_arr = useGetIndustries()

     //Source
     const source_arr = useGetSources()

     //Status
     const status_arr = AddStatusCRM

     //Services

     const service_arr_val = useGetServices()
     const [service_arr,setService_arr] = useState([])
     useEffect(()=>{
       if(service_arr_val.length !== 0)
       {
         const filter_data = service_arr_val.filter((val)=>val.is_parent === 1)
         //console.log('filter_data:',filter_data)
         setService_arr(filter_data)
       }
     },[service_arr_val])
     const [service_modal,setService_modal] = useState()
     const [service_id,setService_id] = useState()
     //const [service_save,setService_save] = useState(false)
     const service_details_fun = (id) =>
     {
      setService_modal(true)
      // setService_id(id)
      setFormData({
        ...formData,
        services: id //Need to comapre in the modal
      })

      //Clearing the error for service
      setService_check(false)
     }
    //  End of Search Services
  
    //Pay Cycle
    const pay_cycle_arr = AddPayScale
    const getPayCycle = (name) =>
    {
      if(pay_cycle_arr.length !== 0)
      {
        const result = pay_cycle_arr.filter((val)=>val.value === name)
        if(result.length !== 0)
          {
              return result[0].name
          }
          else
          {
              return ''
          }  
      }
    }

    //Delete Service
    const delete_service_info = (id,service_id) =>
    {
      if(service_id === 4)
      {
        const deleted_id_arr = formData.hosting_info.filter((val,index) => index !== id)
        // console.log('deleted_id_arr',deleted_id_arr)
         setFormData((prevData)=>{
          //  ...prevData,
          //  hosting_info: deleted_id_arr,
           const updatedData = {
        ...prevData,
        hosting_info: deleted_id_arr,
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));
       return updatedData;
          })
      }
      else
      {
        const deleted_id_arr = formData.service_info.filter((val,index) => index !== id)
       // console.log('deleted_id_arr',deleted_id_arr)
        setFormData((prevData)=>{
          // ...prevData,
          // service_info: deleted_id_arr,
          const updatedData = {
        ...prevData,
        service_info: deleted_id_arr,
      };

      // Save to sessionStorage
      sessionStorage.setItem('add_client', JSON.stringify(updatedData));
       return updatedData;
         })

      }
    }

    //Edit service
    const [edit_modal,setEdit_modal] = useState(false)
    const [edit_id,setEdit_id] = useState()
    const [edit_service_id,setEdit_service_id] = useState()
    const edit_service_info = (id,service_id) =>
    {
      setEdit_service_id(service_id)
      setEdit_id(id)
      setEdit_modal(true)
    }

   //Service
      const getServiceName = (id) => 
      {
          if(service_arr.length !== 0)
          {
              const result = service_arr.filter((val)=> val.id === parseInt(id))
              if(result.length !== 0)
                {
                    return result[0].service_name
                }
                else
                {
                    return ''
                }  
          }
      }
    //Server name
        const server_arr = useGetServerList()
        const getServer_name = (id) =>
        {
           if(server_arr.length !== 0) 
           {
            const result = server_arr.filter((val)=> val.id === parseInt(id))
            if(result.length !== 0)
              {
                  return result[0].name
              }
              else
              {
                  return ''
              }  
           }
        }


    //Package id
    const [packageData,setPackageData] = useState([])
    const [loading,setLoading] = useState([])
    useEffect(()=>{
      fetchData()
    },[])
    const getPackage_name = (id) =>
    {
      if(packageData.length !== 0)
      {
        const result = packageData.filter((val)=> val.id === parseInt(id))
        if(result.length !== 0)
          {
              return result[0].package_name
          }
          else
          {
              return ''
          } 
      }
    }

    const fetchData = async() =>
    {
      try
      {
        const res_data = await GetPackageAPI(auth_token,reg_id);
        if(res_data.status === 1)
        {
          setPackageData(res_data.data)
          setLoading(true)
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
    {
      loading ?
      <>
      <div className={styles.add_lead_main_div}>
         {/* Top Bar */}
         <div className={styles.add_top_bar_main_div}>
        <p>
        Add New Client
        </p>

        <div className='d-flex gap-2'>
            {/* Cancel */}
            <button className={`${styles.crm_export_btn} tbl_filter_btn`}
                    //className={styles.add_cancel_save_new_btn}
                    onClick={()=>close_fun()}>
                Cancel
            </button>

            {/* Save */}
            <button className={`${styles.crm_add_new_btn} tbl_add_btn`}
                    //className={styles.add_save_btn} 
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
         <div className={styles.add_form_main_div}>
        {/* Client info */}
        <>
        <p className={styles.add_form_subtitle}>
        Client Information
        </p>
        <Row className='mb-3'>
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
            Industry Type <span>*</span>
            </Form.Label>
            <Form.Select name='industry_type'
                         className={styles.add_form_input}
                         value={formData.industry_type}
                         style={{ color: formData.industry_type === "" ? "#CBCBCB" : "#000000",
                                  fontSize: formData.industry_type === "" ? "13px" : "16px",
                                  fontWeight: formData.industry_type === "" ? "300px" : "400",
                          }} // Apply red color if placeholder is selected
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry_type}>
                        <option value='' disabled>Select</option>
                        {
                          industry_arr.length !== 0 ?
                          industry_arr.map((val,index) => {
                            return <option value={val.id} key={index}>{val.industry_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.industry_type}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>
         
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Website URL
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
            Phone No
            </Form.Label>
            <Form.Control type='text'
                          name='phone_no'
                          maxLength={10}
                          placeholder='Enter Phone No'
                          className={styles.add_form_input}
                          value={formData.phone_no}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.phone_no}/>
            <Form.Control.Feedback type='invalid'>
                {errors.phone_no}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

         

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Number of Employees
            </Form.Label>
            <Form.Control type='text'
                          name='number_employee'
                          placeholder='Enter Number of Employees'
                          className={styles.add_form_input}
                          value={formData.number_employee}
                          onChange={(e)=> handleChange(e)}/>
            
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            GST No.
            </Form.Label>
            <Form.Control type='text'
                          name='gst_no'
                          placeholder='Enter GST No.'
                          className={styles.add_form_input}
                          value={formData.gst_no}
                          onChange={(e)=> handleChange(e)}/>
            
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
                         style={{ color: formData.source === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.source === "" ? "13px" : "16px",
                          fontWeight: formData.source === "" ? "300px" : "400", }} // Apply red color if placeholder is selected
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.source}>
                        <option value='' disabled>Select</option>
                        {
                          source_arr.length !== 0 ?
                          source_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.source_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.source}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referred By
            </Form.Label>
            <Form.Select name='referred_by'
                         className={styles.add_form_input}
                         value={formData.referred_by}
                         style={{ color: formData.referred_by === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.referred_by === "" ? "13px" : "16px",
                          fontWeight: formData.referred_by === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.referred_by}>
                        <option value='' disabled>Select</option>
                         {
                      reffer_user.length !== 0 ?
                      <>
                       {
                         reffer_user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                       }
                       <option value='0'>Other</option>
                      </>
                      :
                      <option value='' disabled>0 Data</option>
                     }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.referred_by}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          {
            formData.referred_by === '0' &&
           <Col lg={4} md={6}>
             <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referrer Name 
            </Form.Label>
            <Form.Control type='text'
                          name='refer_name'
                          placeholder='Enter Referrer Name'
                          className={styles.add_form_input}
                          value={formData.refer_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.refer_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.refer_name}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
          }

        </Row>
        </>
        {/* End Client info */}

         {/* Divider */}
         <div className={styles.add_divider}></div>

         {/* Coordination Point */}
         <>
        <p className={styles.add_form_subtitle}>
        Coordination Point
        </p>
        {
            formData.coordination_info.map((val,index)=>{
                return <Row key={index}>
                    <Col md={11}>
                <Row className='mb-3'>
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Full Name <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='full_name'
                                  placeholder='Enter Full Name'
                                  className={styles.add_form_input}
                                  value={val.full_name}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].full_name}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].full_name}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Email <span>*</span>
                    </Form.Label>
                    <Form.Control type='email'
                                  name='email'
                                  placeholder='Enter Email'
                                  className={styles.add_form_input}
                                  value={val.email}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].email}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].email}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Phone <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='phone'
                                  maxLength={10}
                                  placeholder='Enter Phone'
                                  className={styles.add_form_input}
                                  value={val.phone}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].phone}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].phone}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    DOB
                    </Form.Label>
                    <Form.Control type='date'
                                  max="1999-12-31"
                                  name='dob'
                                  className={styles.add_form_input}
                                  value={val.dob}
                                  style={{ color: val.dob === "" ? "#CBCBCB" : "#000000",
                                    fontSize: val.dob === "" ? "13px" : "16px",
                                    fontWeight: val.dob === "" ? "300px" : "400", }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}/>
                  
                  </Form.Group>
                  </Col>
        
                  <Col lg={4} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   Designation <span>*</span>
                    </Form.Label>
                    <Form.Select name='designation'
                                 className={styles.add_form_input}
                                 value={val.designation}
                                 style={{ color: val.designation === "" ? "#CBCBCB" : "#000000",
                                  fontSize: val.designation === "" ? "13px" : "16px",
                                  fontWeight: val.designation === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].designation}>
                                <option value='' disabled>Select</option>
                                {
                                  desg_data.length !== 0 ?
                                    desg_data.map((val,index)=>{
                                        return <option value={val.id} key={index}>{val.designation}</option>
                                    })
                                    :
                                    <option value='' disabled>0 Data</option>
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].designation}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
                </Row>
                    </Col>
        
                    <Col md={1} className='d-flex align-items-center'>
                    <div className={styles.add_cancel_btn_main_div}>
                    <button className={styles.cross_btn} onClick={()=>cancel_form_fun('coordination',index)}>
                        X
                    </button>
                    <div className={styles.add_cancel_btn_text_div}>
                      Remove
                    </div>
                    </div>
                    </Col>
                </Row>
            })
        }
       
       <div className={styles.add_multiform_btn_main_div}>
        <button className={`${styles.cross_btn} w-auto mb-4 mt-0`}
                onClick={()=>add_form_fun('coordination')}>
            + Add
        </button>
        </div>
        </>
        {/* End Coordination Point */}

        {/* Divider */}
        <div className={styles.add_divider}></div>

         {/* Service Information */}
         <>
        <p className={styles.add_form_subtitle}>
        Service Information
        </p>
        {/* Service List */}
        <p className={styles.add_form_subtitle}>
        Service List
        </p>
        <div className={styles.service_btn_main_div}>
          {
            ((service_arr.length !== 0) &&
             (service_arr.filter((val)=>val.status !== 0).length !== 0)) ?
            service_arr.filter((val)=>val.status !== 0).map((val,index)=>{
              const selectedIds_serv = formData.service_info.map(item => parseInt(item.service_name));//getting service name
              const selectedIds_host = formData.hosting_info.map(item => parseInt(item.service_name));//getting service name
                                                  
              const isDisabled = ((selectedIds_serv.includes(val.id)) || ((selectedIds_host.includes(val.id))));//disabling the option if val.id of service_arr is there in selectedIds

              return <button className={styles.service_btn} key={index}
                             onClick={()=>service_details_fun(val.id)}
                             style={{pointerEvents: isDisabled ? 'none' : 'auto',
                                     backgroundColor: isDisabled ? '#227F9E' : '#FFFFFF',
                                     color: isDisabled ? '#FFFFFF' : '#227F9E',
                             }}>
              {isDisabled && <FaCheck/>} {val.service_name}
              </button>
            })
            :
            <p className={styles.add_form_label}>
              0 Data
            </p>
          }
          
        </div>
        {
          service_check &&
          <p className='error_form_msg'>
            Please select services
          </p>
        }
        {
          // ((formData.service_info.length !== 0 || formData.hosting_info.length !== 0) && service_save) &&
          ((formData.service_info.length !== 0 || formData.hosting_info.length !== 0)) &&
          <>
          
        {
          //  formData.service_info.length !== 0 && service_save &&
          formData.service_info.length !== 0 &&
           <>
           <div className={styles.list_service_main_div}>
           <p className={styles.add_form_subtitle}>
            Other Services
           </p>
            <Table className={styles.list_service_table} responsive>
                 <thead>
                           <tr>
                               <th>
                                  Service Name
                               </th>

                               <th>
                                  Sub Service
                               </th>

                               <th>
                                  Pay Cycle
                               </th>

                               <th>
                                  Starting Date
                               </th>

                               <th>
                                  End Date
                               </th>

                               <th>
                                  Timelines
                               </th>

                               <th>
                                  Cost
                               </th>
                               <th></th>
                           </tr>
                       </thead>
                       <tbody>
           {
             formData.service_info.map((val_ser,ser_index)=>{
              return <tr key={ser_index}>
              <td>
              {getServiceName(val_ser.service_name)}
              </td>

              <td>
              {val_ser.sub_service_name ? val_ser.sub_service_name : '-'}
              </td>

              <td>
              {getPayCycle(val_ser.pay_cycle)}
              </td>

              <td>
              {val_ser.starting_date}
              </td>

              <td>
              {val_ser.end_date ? val_ser.end_date : '-'}
              </td>

              <td>
              {val_ser.timelines}
              </td>

              <td>
              {val_ser.cost}
              </td>

              <td>
              <div className={styles.service_action_main_div}>
                            
                            {/* Edit */}
                           <div className='action_view_edit_del_div'
                                onClick={()=>edit_service_info(ser_index,val_ser.service_id)}>
                             <FaRegEdit/>
                             <div className='action_text_div'>
                             Edit
                             </div>
                          </div>
                          
                           {/* Delete */}
                           <div className='action_view_edit_del_div action_view_del_ter_div'
                                onClick={()=>delete_service_info(ser_index,val_ser.service_id)}>
                             <RiDeleteBinLine/>
                             <div className='action_text_div'>
                             Delete
                             </div>
                          </div>

                           

                        </div>
              </td>
              
             
          </tr>
          })
           }
           <tr>
                   <td colSpan={6} className={styles.detail_service_total}>
                  
                   Total Business Worth : 
                   
                   </td>

                   <td colSpan={2} className={styles.detail_service_total}
                       style={{textAlign: 'left'}}>
                    ₹{get_total_cost('service')}
                   </td>
                  </tr>
                       </tbody>
               </Table>
        
        </div>
        </>
        }

        {
          //  formData.hosting_info.length !== 0 && service_save &&
          formData.hosting_info.length !== 0 &&
           <>
           <div className={styles.list_service_main_div}>
           <p className={styles.add_form_subtitle}>
            Hosting
           </p>

            <Table className={styles.list_service_table} responsive>
                 <thead>
                           <tr>
                               <th>
                                  Service Name
                               </th>

                               <th>
                                  Server
                               </th>

                               <th>
                                  Package
                               </th>

                               <th>
                                  Pay Cycle
                               </th>

                               <th>
                                  Starting Date
                               </th>

                                <th>
                                  End Date
                               </th>

                               <th>
                                  Timelines
                               </th>

                               <th>
                                  Cost
                               </th>
                               <th></th>
                           </tr>
                       </thead>
                       <tbody>
           {
             formData.hosting_info.map((val_ser,ser_index)=>{
              return <tr key={ser_index}>
              <td>
              {getServiceName(val_ser.service_name)}
              </td>

              <td>
              {val_ser.server_id ? getServer_name(val_ser.server_id) : '-'}
              </td>

              <td>
              {val_ser.package_id ? getPackage_name(val_ser.package_id) : '-'}
              </td>

              <td>
              {getPayCycle(val_ser.pay_cycle)}
              </td>

              <td>
              {val_ser.starting_date}
              </td>

               <td>
              {val_ser.end_date ? val_ser.end_date : '-'}
              </td>

              <td>
              {val_ser.timelines}
              </td>

              <td>
              {val_ser.cost}
              </td>

              <td>
              <div className={styles.service_action_main_div}>

                           {/* Edit */}
                           <div className='action_view_edit_del_div'
                                onClick={()=>edit_service_info(ser_index,val_ser.service_id)}>
                             <FaRegEdit/>
                             <div className='action_text_div'>
                             Edit
                             </div>
                          </div>

                           {/* Delete */}
                           <div className='action_view_edit_del_div action_view_del_ter_div'
                                onClick={()=>delete_service_info(ser_index,val_ser.service_id)}>
                             <RiDeleteBinLine/>
                             <div className='action_text_div'>
                             Delete
                             </div>
                          </div>

                        </div>
              </td>
              
             
          </tr>
          })
           }

         <tr>
                   <td colSpan={7} className={styles.detail_service_total}>
                  
                   Total Business Worth : 
                   
                   </td>

                   <td colSpan={2} className={styles.detail_service_total}
                       style={{textAlign: 'left'}}>
                    ₹{get_total_cost('hosting')}
                   </td>
                  </tr>
                       </tbody>
               </Table>
        
        </div>

        </>
        }
        
        {/* <p className={styles.add_service_total}>
        Total Business Worth : ₹{get_total_cost()}
        </p> */}
        </>
        }
        </>
        {/* End Service Information */}

        {/* Divider */}
        <div className={styles.add_divider}></div>

        {/* Address Information  */}
        <>
        <p className={styles.add_form_subtitle}>
        Address Information
        </p>
        <Row>
          <Col lg={12} md={6}>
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

          <Row className='mb-3'>
          
          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Country <span>*</span>
            </Form.Label>
            <Form.Select name='country'
                         className={styles.add_form_input}
                         value={formData.country}
                         style={{ color: formData.country === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.country === "" ? "13px" : "16px",
                          fontWeight: formData.country === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.country}>
                        <option value='' disabled>Select</option>
                        {
                          country_arr.length !== 0 ?
                          country_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.country_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.country}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            State <span>*</span>
            </Form.Label>
            <Form.Select name='state'
                         className={styles.add_form_input}
                         value={formData.state}
                         style={{ color: formData.state === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.state === "" ? "13px" : "16px",
                          fontWeight: formData.state === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.state}>
                        <option value='' disabled>Select</option>
                        {
                          state_arr.length !== 0 ?
                          state_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.state_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.state}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            City <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='city'
                          placeholder='Enter City'
                          className={styles.add_form_input}
                          value={formData.city}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.city}/>
            <Form.Control.Feedback type='invalid'>
                {errors.city}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>


          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Pincode <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='zip'
                          maxLength={6}
                          placeholder='Enter Pincode'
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
        {/* End Address Information  */}

          {/* Divider */}
          <div className={styles.add_divider}></div>

        {/* Additional Information */}
        <>
        <p className={styles.add_form_subtitle}>
        Additional Information 
        </p>
       
          <Row>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Assigned To <span>*</span>
            </Form.Label>
            <Select
                isMulti
                options={user}
                value={selectedOptions}
                onChange={onHandleChangeAssign}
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
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Status <span>*</span>
            </Form.Label>
            <Form.Select name='status'
                         className={styles.add_form_input}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.status === "" ? "13px" : "16px",
                          fontWeight: formData.status === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.status}>
                        <option value='' disabled>Select</option>
                        {
                          status_arr.length !== 0 ?
                          status_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.status}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        
        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Meeting of Minutes
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='meeting_of_minutes'
                          placeholder='Enter Meeting of Minutes'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.meeting_of_minutes}
                          onChange={(e)=> handleChange(e)}/>
                          
          </Form.Group>
          </Col>

          </Row>

        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Remarks
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='remarks'
                          placeholder='Enter Remarks'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.remarks}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>

          </Row>
        </>
        {/* End of Additinal Information */}

        </div>
        {/* End of Form */}
      </div>
       
       {/* Scroll Top */}
       <Scrolltop/>
      
      {/* Modal */}
      {
        close_modal &&
        <CloseModal
         show={close_modal}
         onHide={()=>setClose_modal(false)}
         path={lead_id !== '' ? '/view-leads' : '/view-clients'}
         name='client'
         />
      }

      {
        service_modal &&
        <AddServices
        show={service_modal}
        onHide={()=>setService_modal(false)}
        formData={formData}
        setFormData={setFormData}
        service_id={service_id}
        //setService_save={setService_save}
        setColor={setColor}/>
      }

      {
        edit_modal &&
        <EditServices
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        formData={formData}
        setFormData={setFormData}
        edit_id={edit_id}
        edit_service_id={edit_service_id}/>
      }

       {/* Toast */}
              <MessageToast
                    show={toast_show}
                    setShow={setToast_show}
                    api_msg={api_err}
              color={color}/>
      {/* End of Modal */}
      {/* {console.log('formData:',formData)} */}
          {/* {console.log('errors:',errors)} */}
      {/* {console.log('service_save:',service_save)} */}

      {/* {console.log('clear_check:',clear_check)} */}


      </>
      :
      <Loader/>
    }

   
    </>
  )
}

export default AddClient
