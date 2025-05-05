import React, { useEffect, useRef } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import Modal from 'react-bootstrap/Modal';


//Icons
import { IoClose } from "react-icons/io5";
import { Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';

//Editor
import JoditEditor from 'jodit-react';
import { useNavigate } from 'react-router-dom';
import { FiUpload } from 'react-icons/fi';
import useGetDepartments from '../../CustomHooks/useGetDepartments';
import useGetClients from '../../CustomHooks/useGetClients';
import { PMSPriority } from '../../CommonData/PMSPriority';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { useSelector } from 'react-redux';
import { GetProjDetails } from './APIDetails/GetProjDetails';

function EditPMS(props) {
   //FormData
              const [formData,setFormData] = useState({
                 project_title: '',
                 client_id: '',
                 department_id: '',
                 project_manager_id: '',
                 starting_date: '',
                 due_date: '',
                 project_description: '',
                 tag: '',
                 prority: '',
                 file_name: '',
                 link: ''
              })
   
               //Editor
              const [content, setContent] = useState(); // State to store editor content
          
              const [errors,setErrors] = useState({
               // project_title: '',
               // owner: '',
               // starting_date: '',
               // due_date: '',
               // content_info: '',//Editor
               // tag: '',
               // prority: '',
               // file_name: '',
               // link: ''
   
               project_title: '',
               client_id: '',
               department_id: '',
               project_manager_id: '',
               starting_date: '',
               due_date: '',
               project_description: '',
               tag: '',
               prority: '',
               file_name: '',
               link: ''
              })
          
          //API
          useEffect(()=>{
            getpmsData()
          },[])
          

          const auth_token = useSelector((state)=>state.crm_authData.token)
          const getpmsData = async() =>
          {
            try
            {
             const res_data = await GetProjDetails(props.project_id,auth_token)
              console.log('res_data_details:',res_data)
             if(res_data.status === '1')
             {
                const data = res_data.data;
                setFormData({
                 project_title: data.project_name ? data.project_name : '',
                 client_id: data.client_id ? data.client_id : '',
                 department_id: data.department_id ? data.department_id : '',
                 project_manager_id: data.project_manager_id ? data.project_manager_id : '',
                 starting_date: data.start_date ? data.start_date : '',
                 due_date: data.due_date ? data.due_date : '',
                 project_description: data.project_description ? data.project_description : '',
                 tag: data.tag ? data.tag : '',
                 prority: data.priority ? data.priority : '',
                 file_name: data.file_name ? data.file_name : '',
                 link: data.link ? data.link : '',
                })

                setErrors({
                  project_title: '',
                  client_id: '',
                  department_id: '',
                  project_manager_id: '',
                  starting_date: '',
                  due_date: '',
                  project_description: '',
                  tag: '',
                  prority: '',
                  file_name: '',
                  link: ''
                })
             }
             else
             {
                setFormData({
                  project_title: '',
                  client_id: '',
                  department_id: '',
                  project_manager_id: '',
                  starting_date: '',
                  due_date: '',
                  project_description: '',
                  tag: '',
                  prority: '',
                  file_name: '',
                  link: ''
                })

                setErrors({
                  project_title: '',
                  client_id: '',
                  department_id: '',
                  project_manager_id: '',
                  starting_date: '',
                  due_date: '',
                  project_description: '',
                  tag: '',
                  prority: '',
                  file_name: '',
                  link: ''
                })
             }
            }
            catch(error)
            {
              console.error('API error:',error)
            }
          }
              // OnChange
              const handleChange = (e) =>
              {
                 const {name,value} = e.target
                 const newData = {...formData}
                 if(name === 'file_name')
                   {
                    const selectedFile = e.target.files[0];
                    if (selectedFile) {
                       setFormData({
                        ...formData,
                        [name]: selectedFile
                       })
                    }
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
                          [name]: ''
                      })
                  }
              }
              // End of OnChange
          
              //On Submit
              const navigate = useNavigate()
               const reg_id = useSelector((state)=>state.crm_authData.reg_id)
               const role_id = useSelector((state)=>state.crm_authData.role_id)
               const [force_create,setForce_create] = useState(false)
              const handleSubmit = async(e) =>
              {
                 e.preventDefault()
                 const formerrors = validate()
                 //Contents
                 // const contents = modal_editor.current?.value;
   
                 if(Object.keys(formerrors).length > 0)
                 {
                  setErrors(formerrors)
                 }
                 else
                 {
                   // setErrors({
                   //   ...errors,
                   //   content_info: ''
                   // })
   
                   //setContent(contents) when doing api intgrtion
   
                   try
                   {
                     const res_body = {
                       reg_id: reg_id,
                       client_id: formData.client_id,
                       project_name: formData.project_title,
                       department_id: formData.department_id,
                       project_manager_id: formData.project_manager_id,
                       start_date: formData.starting_date,
                       due_date: formData.due_date,
                       project_description: formData.project_description,
                       tag: formData.tag,
                       priority: formData.prority,
                       created_by: role_id,
                       //force_create: false //Uncomment later
                     }
                     //console.log('res_body:',res_body)

                     navigate('/pms')
   
                  //    const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/add`,{
                  //      method: 'POST',
                  //      headers: {
                  //        'Content-Type' : 'application/json',
                  //        'x-auth-token': auth_token
                  //      },
                  //      body: JSON.stringify(res_body)
                  //  })
                  //  const res_data = await response.json()
                  //  //console.log('res_data:',res_data)
                  //  if(res_data.status === '1')
                  //  {
                  //    setFormData({
                  //      project_title: '',
                  //      client_id: '',
                  //      department_id: '',
                  //      project_manager_id: '',
                  //      starting_date: '',
                  //      due_date: '',
                  //      project_description: '',
                  //      tag: '',
                  //      prority: '',
                  //      file_name: '',
                  //      link: ''
                  //     })
       
                  //     //Editor
                  //    //  setContent('<p><br></p>')
                     
                  //     props.setToast_show(true)
                  //     props.setApi_del_ter_msg(res_data.message)
                  //     props.onHide()
                  //  }
                  //  else if(res_data.status === '2')
                  //  {
                  //    setForce_create(true)
                  //  }
                  //  else
                  //  {
                  //    props.setToast_show(true)
                  //    props.setApi_del_ter_msg(res_data.error)
                  //    props.onHide()
                  //  }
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
                   project_title,
                   client_id,
                   department_id,
                   project_manager_id,
                   starting_date,
                   due_date,
                   project_description,
                   tag,
                   prority,
                   link
                  } = {...formData}
          
                  const newErrors = {}
   
                 //  const contents = modal_editor.current?.value;
   
                  const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
     
                  if(project_title === '') {newErrors.project_title = 'Please enter the project title'}
         
                  if(client_id === '') {newErrors.client_id = 'Please select client'}
   
                  if(department_id === '') {newErrors.department_id = 'Please select department'}
   
                  if(project_manager_id === '') {newErrors.project_manager_id = 'Please select user'}
         
                  if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}
         
                  if(due_date === '') {newErrors.due_date = 'Please select the due date'}
                  
                  if(project_description === '') {newErrors.project_description = 'Please enter the project description'}
   
                  if(tag === '') {newErrors.tag = 'Please enter the tag'}
     
                  if(prority === '') {newErrors.prority = 'Please enter the prority'}
                  
                  //Editor
                 //  if(contents === '<p><br></p>') 
                 //   {
                 //     newErrors.content_info = 'Please enter the content'
                 //   }
   
                   if((link !== '') && (!urlPattern.test(formData.link)))
                   {
                      newErrors.link = 'Please enter valid the file link'
                   }
   
                  return newErrors
          
              }
          
              //Close
              const close_fun = () => 
              {
                  setFormData({
                   project_title: '',
                   client_id: '',
                   department_id: '',
                   project_manager_id: '',
                   starting_date: '',
                   due_date: '',
                   project_description: '',
                   tag: '',
                   prority: '',
                   file_name: '',
                   link: ''
                  })
                  
                 //Editor
                 // setContent('<p><br></p>')
   
                  setErrors({
                   // project_title: '',
                   // owner: '',
                   // starting_date: '',
                   // due_date: '',
                   // content_info: '',//Editor
                   // tag: '',
                   // prority: '',
                   // file_name: '',
                   // link: ''
   
                   project_title: '',
                   client_id: '',
                   department_id: '',
                   project_manager_id: '',
                   starting_date: '',
                   due_date: '',
                   project_description: '',
                   tag: '',
                   prority: '',
                   file_name: '',
                   link: ''
                  })
                  props.onHide()
              }
   
      //Text Editor 
   //    const modal_editor = useRef(null);
   
   // const modal_config = {
   //     readonly: false,
   //     uploader: {
   //       insertImageAsBase64URI: true
   //     },
   //     buttons: [
   //       'source', '|',
   //       'bold', 'italic', 'underline', '|',
   //       'ul', 'ol', '|',
   //       'outdent', 'indent', '|',
   //       'font', 'fontsize', 'brush', 'paragraph', '|',
   //       'image', 'link', '|',
   //       'align', 'undo', 'redo', '|',
   //     ],
   //     toolbarAdaptive: false, // Disable adaptive behavior
   //     removeButtons: ['table', 'file', 'video', 'preview','print','fullsize', 'eraser','speechRecognize'], // Removes additional unwanted buttons
   //     events: {
   //       afterInit: (editorInstance) => {
   //         modal_editor.current = editorInstance;
   
   //         // Custom button logic
   //         editorInstance.registerButton({
   //           exec: (editor) => {
   //             const selectedImage = editor.selection.current();
   //             if (selectedImage && selectedImage.nodeName === 'IMG') {
   //               const fileInput = document.createElement('input');
   //               fileInput.type = 'file';
   //               fileInput.accept = 'image/*';
   //               fileInput.onchange = (e) => {
   //                 const file = e.target.files[0];
   //                 if (file) {
   //                   const reader = new FileReader();
   //                   reader.onload = (e) => {
   //                     selectedImage.src = e.target.result;
   //                   };
   //                   reader.readAsDataURL(file);
   //                 }
   //               };
   //               fileInput.click();
   //             } else {
   //               alert('Please select an image to replace.');
   //             }
   //           }
   //         });
   //       }
   //     }
   //   };
   
      //End of Text Editor
   
   
     //Upload Agreement
         const upload_agreeRef = useRef()
         
         const handleButtonClick = () => 
         {
           upload_agreeRef.current.click(); // Triggers the file input click  
         };
     
        
         //User
         const [user,setUser] = useState([])
         useEffect(()=>{
           setForce_create(false)
           getUserData()
         },[])
         const getUserData = async() =>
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
         
         //Departments
         const dept = useGetDepartments()
   
         //clients
         const clients = useGetClients()
   
         //Priority
         const priority = PMSPriority
     return (
       <>
       <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.timeline_modal}>
      <Modal.Header className='d-flex justify-content-between align-items-center'>
       <p className={styles.timeline_modal_title}>
            Edit Project
            </p>
   
            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       {/* Project Title */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Project Title <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='project_title'
                          placeholder='Enter project title'
                          className={styles.add_form_input}
                          value={formData.project_title}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.project_title}/>
            <Form.Control.Feedback type='invalid'>
                {errors.project_title}
            </Form.Control.Feedback>
          </Form.Group>
           
           {/* Client.dept,user */}
           <Row>
              {/* Client */}
           <Col md={4} className={styles.pms_add_input_col_right}>     
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client <span>*</span>
            </Form.Label>
            <Form.Select name='client_id'
                         className={styles.add_form_input}
                         value={formData.client_id}
                         style={{ color: formData.client_id === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.client_id === "" ? "13px" : "16px",
                           fontWeight: formData.client_id === "" ? "300px" : "400",  }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client_id}>
                        <option value='' disabled>Select</option>
                        {
                         clients.length !== 0 &&
                         clients.map((val,index)=>{
                           return <option value={val.id} key={index}>{val.company_name}</option>
                         })
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.client_id}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
   
              {/* Department */}
              <Col md={4} className={styles.pms_add_input_col_right}>     
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Department <span>*</span>
            </Form.Label>
            <Form.Select name='department_id'
                         className={styles.add_form_input}
                         value={formData.department_id}
                         style={{ color: formData.department_id === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.department_id === "" ? "13px" : "16px",
                           fontWeight: formData.department_id === "" ? "300px" : "400",  }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.department_id}>
                        <option value='' disabled>Select</option>
                        {
                         dept.length !== 0 &&
                         dept.map((val,index)=>{
                           return <option value={val.id} key={index}>{val.department_name}</option>
                         })
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.department_id}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
   
           {/* User */}
          <Col md={4} className={styles.pms_add_input_col_right}>     
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            User <span>*</span>
            </Form.Label>
            <Form.Select name='project_manager_id'
                         className={styles.add_form_input}
                         value={formData.project_manager_id}
                         style={{ color: formData.project_manager_id === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.project_manager_id === "" ? "13px" : "16px",
                           fontWeight: formData.project_manager_id === "" ? "300px" : "400",  }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.project_manager_id}>
                        <option value='' disabled>Select</option>
                        {
                         user.length !== 0 &&
                         user.filter((val)=>val.user_role === 'manager').map((val,index)=>{
                           return <option value={val.id} key={index}>{val.first_name}</option>
                         })
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.project_manager_id}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
          </Row>
   
          {/* Start,End */}
          <Row>
   
           <Col md={6} className={styles.pms_add_input_col_right}>
           {/* Starting Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Starting Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='starting_date'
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
   
           <Col md={6}>
            {/* Due date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Due Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='due_date'
                          className={styles.add_form_input}
                          value={formData.due_date}
                          style={{ color: formData.due_date === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.due_date === "" ? "13px" : "16px",
                           fontWeight: formData.due_date === "" ? "300px" : "400",  }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.due_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.due_date}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
          </Row>
         
         {/* Editor */}
          {/* <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Description <span>*</span>
            </Form.Label>
          <JoditEditor
         ref={modal_editor}
         value={content}
         config={modal_config}/>
   
         {
           errors.content_info !== '' &&
           <p className='error_form_msg'>
           {errors.content_info}
          </p>
         }
        </Form.Group> */}
        
                 {/* Description */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
             Description <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='project_description'
                          placeholder='Enter description'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.project_description}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.project_description}/>
            <Form.Control.Feedback type='invalid'>
                {errors.project_description}
            </Form.Control.Feedback>
          </Form.Group>
   
        <Row>
           <Col md={6} className={styles.pms_add_input_col_right}>
            {/* Tag */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Tag <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='tag'
                          placeholder='Enter tag'
                          className={styles.add_form_input}
                          value={formData.tag}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.tag}/>
            <Form.Control.Feedback type='invalid'>
                {errors.tag}
            </Form.Control.Feedback>
          </Form.Group>
            
           </Col>
   
           <Col md={6}>
            {/* Prority */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Priority <span>*</span>
            </Form.Label>
            <Form.Select name='prority'
                         className={styles.add_form_input}
                         value={formData.prority}
                         style={{ color: formData.prority === "" ? "#CBCBCB" : "#000000",
                           fontSize: formData.prority === "" ? "13px" : "16px",
                           fontWeight: formData.prority === "" ? "300px" : "400",  }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.prority}>
                        <option value='' disabled>Select</option>
                        {
                         priority.length !== 0 &&
                         priority.map((val,index)=>{
                           return <option value={val.value} key={index}>{val.name}</option>
                         })
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.prority}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
   
          </Row>
          
          {/* Attachments */}
          <>
          <p className={`${styles.add_form_label} mb-0`}>
           Attachment (Optional)
          </p>
   
          <Row>
           <Col md={6} className={styles.pms_add_input_col_right}>
             {/* Upload file */}
             <Form.Group className={styles.add_form_grp}>
          <Form.Label className={styles.add_form_label}>
          Upload Attachment
           </Form.Label>
              <div className={styles.upload_doc_div}
               onClick={()=>handleButtonClick()}>
                  {
                       formData.file_name === '' ?
                       <><span>Upload here</span> <FiUpload/></> :
                       formData.file_name.name
                   }
              </div>
           <input
                   type="file"
                   name='file_name'
                   ref={upload_agreeRef}
                   style={{ display: 'none' }}
                   onChange={(e)=>handleChange(e)}
           />
          
           </Form.Group>
           </Col>
   
           <Col md={6}>
            {/* Link */}
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Link
            </Form.Label>
            <Form.Control type='text'
                          name='link'
                          placeholder='Enter attachment link'
                          className={styles.add_form_input}
                          value={formData.link}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.link}/>
            <Form.Control.Feedback type='invalid'>
                {errors.link}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
   
          </Row>
          </>
      
   
        <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           Save
        </button>
   
        <button className={styles.close_btn} onClick={()=>close_fun()}>
           Cancel
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
   
    {/* {console.log('formData:',formData)}
    {console.log('content:', content)} */}
    </>
     )
}

export default EditPMS
