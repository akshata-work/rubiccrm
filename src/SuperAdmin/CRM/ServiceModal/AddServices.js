import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../styles/CRM/AddClient.module.css'
import Modal from 'react-bootstrap/Modal';


import { Col, Form, InputGroup, Row } from 'react-bootstrap';
import { useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import { AddPayScale } from '../../../CommonData/AddPayScale';
function AddServices(props) {
    // Services Search bar
    const [searchBar_val,setSearchBar_val] = useState('')
    const [searchBar_err,setSearchBar_err] = useState('')
     const search_service_bar_ref = useRef(null)
         const search_service_list_ref = useRef(null)
         const [search_service,setSearch_service] = useState(false)
    
         const handleChange_search_service = (e) =>
         {
            const {name,value} = e.target
            const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
    
              if(urlPattern.test(value))
              {
                setSearchBar_val('')
              }
              else
              { 
                setSearchBar_val(value)
    
               //Displaying the list
               if(value !== '')
               {
                search_service_list_ref.current.classList.add(styles.service_list_display_div)
                setSearch_service(!search_service)
               }
               else
               {
               search_service_list_ref.current.classList.remove(styles.service_list_display_div)
               setSearch_service(!search_service)
               }
            }
     
             //Clearing errors
             setSearchBar_err('')
         }
    
         //Onclick outside removing the drp
         const handleClickOutside = (event) =>
         {
          if(
            search_service_bar_ref.current && !search_service_bar_ref.current.contains(event.target) &&
            search_service_list_ref.current && !search_service_list_ref.current.contains(event.target)
            )
            {
              search_service_list_ref.current.classList.remove(styles.service_list_display_div)
            }
         }
    
         useEffect(()=>{
          if(search_service)
          {
            document.addEventListener('mousedown',handleClickOutside)
          }
          else
          {
            document.removeEventListener('mousedown',handleClickOutside)
          }
         },[search_service])
    // End of Search Bar

    //Service info
    const dummy_data = [
        {
            id: 1,
            name: 'GoDaddy',
            desc: 'Description',
            space: 'Space',
            spec: 'Specification',
            cost: 'Cost'
        },
        {
            id: 2,
            name: 'Aws',
            desc: 'Description',
            space: 'Space',
            spec: 'Specification',
            cost: 'Cost'
        },
        {
            id: 3,
            name: 'Hostinger',
            desc: 'Description',
            space: 'Space',
            spec: 'Specification',
            cost: 'Cost'
        },
        {
            id: 4,
            name: 'Development',
            desc: 'Description',
            space: 'Space',
            spec: 'Specification',
            cost: 'Cost'
        }
    ]
    
    // Form
    
    //Get PayScale
    const pay_cycle_arr = AddPayScale
    //Add service
    const [errors,setErrors] = useState({
        service_info: []
    })

    const [add_exist_err,setAdd_exist_err] = useState(false)
    const [localServiceInfo, setLocalServiceInfo] = useState({
        service_info: []
    });
    const add_fun = (name) =>
    {
       setAdd_exist_err(false)
       const exist_name = localServiceInfo.service_info.length !== 0 ? 
                          localServiceInfo.service_info.some((item)=>item.service_name === name) : false
        if(!exist_name)
        {
            setLocalServiceInfo((prevData)=>({
                ...prevData,
                service_info: [
                    ...prevData.service_info,
                    {
                        service_name: name,
                        sub_services: name,
                        timelines: '',
                        pay_cycle: '',
                        starting_date: '',
                        cost: ''
                    }
                ]
               }))
         //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        service_info: [
            ...prevErrors.service_info,
            {
                timelines: '',
                pay_cycle: '',
                starting_date: '',
                cost: ''
            }
        ]
    }));
        }
        else
        {
            setAdd_exist_err(true)
        }

       
    }

    //OnChange
    const handleChange_multiForms = (e,id) =>
        {
           const {name,value} = e.target
           const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
    
            if(urlPattern.test(value))
            {
              setLocalServiceInfo((prevData)=>({
                ...prevData,
                service_info: prevData.service_info.map((form_val,index)=>
                    id === index ? {...form_val,[name]: ''} : form_val
                )
                }))
            }
            else
            {
            if(name === 'cost')
                {
                    if(value === '')
                        {
                            setLocalServiceInfo((prevData)=>({
                                ...prevData,
                                service_info: prevData.service_info.map((form_val,index)=>
                                    id === index ? {...form_val,[name]: ''} : form_val
                                )
                                }))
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
                            setLocalServiceInfo((prevData)=>({
                                ...prevData,
                                service_info: prevData.service_info.map((form_val,index)=>
                                    id === index ? {...form_val,[name]: `₹${numericValue}`} : form_val
                                )
                                }))
                          }
            
                        }
                }
                else
                {
                    setLocalServiceInfo((prevData)=>({
                   ...prevData,
                   service_info: prevData.service_info.map((form_val,index)=>
                       id === index ? {...form_val,[name]: value} : form_val
                   )
                   }))
                }
              }
    
                 //Clearing the errors
             if (errors.service_info && errors.service_info[id]?.[name]) {
                setErrors((prevData) => ({
                    ...prevData,
                    service_info: prevData.service_info.map((form_val, index) =>
                        id === index ? { ...form_val, [name]: '' } : form_val
                    )
                }));
            }
           
        }
    
    //Cancel Form
   const cancel_form_fun = (id) =>
    {
         setLocalServiceInfo((prevData)=>({
             ...prevData,
             service_info: prevData.service_info.filter((val,index)=>index!==id)
           }))
    }
    // End of Form

    // Save
    const save_fun = () =>
    {
        if (validateForm()) //If returning true than submits
        {
            props.setFormData((prevData) => ({
                ...prevData,
                service_info: [
                    ...prevData.service_info,
                    ...localServiceInfo.service_info //spread operator to unpack the array of object
                ]
              }));
            props.setService_save(true)
              props.onHide()
              setLocalServiceInfo({
                service_info: []
              })
              setErrors({
                service_info:[]
              })
        } 
    }

    const validateForm = () => {
        const newErrors = {
            service_info: localServiceInfo.service_info.map((service) => ({
                ...(service.service_name === 'Development' && {
                timelines: service.timelines ? '' : 'Timelines is required',
                }),
                pay_cycle: service.pay_cycle ? '' : 'Pay cycle is required',
                starting_date: service.starting_date ? '' : 'Starting date is required',
                cost: service.cost === '' || service.cost === '.' || service.cost === '₹.' || service.cost === '₹'
                      ? 'Cost is required' : '',
            })),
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

    //Cancel
    const cancel_fun = () =>
    {
        props.onHide()
        setLocalServiceInfo({
          service_info: []
        })
        setErrors({
          service_info:[]
        })
    }
  return (
    <>
      <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.service_modal}>
     
      <Modal.Body>
       {/* Search bar and service list */}
       <div className={styles.service_search_main_div}>
               <Form.Group className={styles.add_form_grp}>
               <Form.Label className={styles.add_form_label}>
                 Service <span>*</span>
               </Form.Label>
               <InputGroup className={styles.search_service_input_group}>
               <InputGroup.Text style={{borderColor: searchBar_err !== ''  ? '#dc3545' : '#DCE0E4'}}>
               <IoSearch/>
               </InputGroup.Text>
                 <Form.Control type='text'
                               name='services'
                               placeholder='Search our services'
                               className={styles.add_form_input}
                               style={{borderColor: searchBar_err !== ''  ? '#dc3545' : '#DCE0E4'}}
                               value={searchBar_val}
                               onChange={(e)=> handleChange_search_service(e)}
                               ref={search_service_bar_ref}
                               isInvalid={searchBar_err !== ''}/>
               <Form.Control.Feedback type='invalid'>
                 {searchBar_err}
               </Form.Control.Feedback>
             </InputGroup>
               </Form.Group>
               {/* Service List */}
               
               <div className={styles.service_list_div} ref={search_service_list_ref}>
                  {/* Div 1 */}
                  <div className={styles.service_list_content_div}>
                   <p className={styles.service_name}>
                     Hosting
                   </p>
                   
                   <p className={styles.service_info}>
                   AWS | Godaddy | Hostingar
                   </p>
                  </div>
       
                   {/* Div 2 */}
                   <div className={styles.service_list_content_div}>
                   <p className={styles.service_name}>
                   Digital Marketing
                   </p>
                   
                   <p className={styles.service_info}>
                   SEO | Video | Marketing
                   </p>
                  </div>
               </div>
               </div>
        {/* End Search bar and service list */}

        {/* Service details */}
        <div className={styles.service_modal_info_main_div}>
            {
                dummy_data.length !== 0 &&
                dummy_data.map((val,index)=>{
                    return <div className={styles.service_modal_info_div} key={index}>
                        <div className='d-flex justify-content-between'>
                         <p className={styles.service_modal_service_name}>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                         </p>
                         <button className={styles.service_add_btn} 
                                 onClick={()=>add_fun(val.name)}
                                >
                            + Add
                        </button>
                        </div>

                        <p className={styles.service_modal_service_info}>
                            {val.desc !== 'undefined' && val.desc !== null ? val.desc : ''}
                        </p>

                        <p className={styles.service_modal_service_info}>
                            {val.space !== 'undefined' && val.space !== null ? val.space : ''}
                        </p>

                        <p className={styles.service_modal_service_info}>
                            {val.spec !== 'undefined' && val.spec !== null ? val.spec : ''}
                        </p>

                        <p className={styles.service_modal_service_info}>
                            {val.cost !== 'undefined' && val.cost !== null ? val.cost : ''}
                        </p>
                      </div>
                })
            }
        </div>
        {/* End of service details */}
        {
            add_exist_err &&
            <p className='error_form_msg mt-4'>
                Service already added
            </p>
        }
        {/* Form */}
        <div className='mt-4'>
        {   
            localServiceInfo.service_info.length !== 0 &&
            localServiceInfo.service_info.map((val_ser,ser_index)=>{
                          return <Row key={ser_index}>
                          <Col md={11}>
                      <Row className='mb-3'>
                        <Col lg={2} md={6} className={styles.coordinate_service_col}>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Service <span>*</span>
                          </Form.Label>
                          <Form.Control type='text'
                                        name='service_name'
                                        placeholder='Enter Service'
                                        className={styles.add_form_input}
                                        value={val_ser.service_name}
                                        readOnly/>
                        </Form.Group>
                        </Col>
                         
                         {
                            val_ser.service_name !== 'Development' &&
                            <Col lg={2} md={6} className={styles.coordinate_service_col}>
                            <Form.Group className={styles.add_form_grp}>
                              <Form.Label className={styles.add_form_label}>
                              Sub Service <span>*</span>
                              </Form.Label>
                              <Form.Control type='text'
                                            name='sub_services'
                                            placeholder='Enter Sub Service'
                                            className={styles.add_form_input}
                                            value={val_ser.sub_services}
                                            readOnly/>
                            </Form.Group>
                            </Col>
                         }

                         {
                            val_ser.service_name === 'Development' &&
                            <Col lg={2} md={6} className={styles.coordinate_service_col}>
                            <Form.Group className={styles.add_form_grp}>
                              <Form.Label className={styles.add_form_label}>
                              Timelines <span>*</span>
                              </Form.Label>
                              <Form.Control type='text'
                                            name='timelines'
                                            placeholder='Enter Timelines'
                                            className={styles.add_form_input}
                                            value={val_ser.timelines}onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                           isInvalid={!!errors.service_info[ser_index].timelines}/>
                                  <Form.Control.Feedback type='invalid'>
                                      {errors.service_info[ser_index].timelines}
                                  </Form.Control.Feedback>
                            </Form.Group>
                            </Col>
                         }
                       
              
                        <Col lg={2} md={6} className={styles.coordinate_service_col}>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Pay Cycle <span>*</span>
                          </Form.Label>
                          <Form.Select name='pay_cycle'
                                       className={styles.add_form_input}
                                       value={val_ser.pay_cycle}
                                       style={{ color: val_ser.pay_cycle === "" ? "#CBCBCB" : "#000000",
                                        fontSize: val_ser.pay_cycle === "" ? "13px" : "16px",
                                        fontWeight: val_ser.pay_cycle === "" ? "300px" : "400", }}
                                       onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                      isInvalid={!!errors.service_info[ser_index].pay_cycle}
                                        >
                                      <option value='' disabled>Select</option>
                                      {
                                        pay_cycle_arr.length !== 0 &&
                                        pay_cycle_arr.map((val,index)=>{
                                          return <option value={val.value} key={index}>{val.name}</option>
                                        })
                                      }
                          </Form.Select>
                          <Form.Control.Feedback type='invalid'>
                                  {errors.service_info[ser_index].pay_cycle}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </Col>
              
                        <Col lg={2} md={6} className={styles.coordinate_service_col}>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Starting Date <span>*</span>
                          </Form.Label>
                          <Form.Control type='date'
                                        name='starting_date'
                                        className={styles.add_form_input}
                                        value={val_ser.starting_date}
                                        style={{ color: val_ser.starting_date === "" ? "#CBCBCB" : "#000000",
                                          fontSize: val_ser.starting_date === "" ? "13px" : "16px",
                                          fontWeight: val_ser.starting_date === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                        onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                       isInvalid={!!errors.service_info[ser_index].starting_date}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.service_info[ser_index].starting_date}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </Col>
              
                        <Col lg={4} md={6} className={styles.coordinate_service_col}>
                        <Form.Group className={styles.add_form_grp}>
                          <Form.Label className={styles.add_form_label}>
                          Cost <span>*</span>
                          </Form.Label>
                          <Form.Control type='text'
                                        name='cost'
                                        placeholder='Enter Cost'
                                        className={styles.add_form_input}
                                        value={val_ser.cost}
                                        onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                       isInvalid={!!errors.service_info[ser_index].cost}/>
                              <Form.Control.Feedback type='invalid'>
                                  {errors.service_info[ser_index].cost}
                              </Form.Control.Feedback>
                        </Form.Group>
                        </Col>
                      </Row>
                          </Col>
              
                          <Col md={1} className='d-flex align-items-center'>
                          <button className={styles.cross_btn} onClick={()=>cancel_form_fun(ser_index)}>
                              X
                          </button>
                          </Col>
                      </Row>
                      })
        }
        </div>
        {/* End of Form */}

        <div className={styles.service_add_btn_main_div}>
        <button className={`${styles.service_save_btn} tbl_add_btn`} 
                onClick={(e)=>save_fun(e)}
                >
           Save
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

export default AddServices
