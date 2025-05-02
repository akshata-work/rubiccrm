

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

function AddPMS(props) {
  //FormData
           const [formData,setFormData] = useState({
              project_title: '',
              owner: '',
              starting_date: '',
              due_date: '',
              tag: '',
              prority: '',
              file_name: '',
              link: ''
           })

            //Editor
           const [content, setContent] = useState(); // State to store editor content
       
           const [errors,setErrors] = useState({
            project_title: '',
            owner: '',
            starting_date: '',
            due_date: '',
            content_info: '',//Editor
            tag: '',
            prority: '',
            file_name: '',
            link: ''
           })
       
       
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
           const handleSubmit = (e) =>
           {
              e.preventDefault()
              const formerrors = validate()
              //Contents
              const contents = modal_editor.current?.value;

              if(Object.keys(formerrors).length > 0)
              {
               setErrors(formerrors)
              }
              else
              {
                setErrors({
                  ...errors,
                  content_info: ''
                })

                //setContent(contents) when doing api intgrtion

               setFormData({
                project_title: '',
                owner: '',
                starting_date: '',
                due_date: '',
                tag: '',
                prority: '',
                file_name: '',
                link: ''
               })

               //Editor
               setContent('<p><br></p>')
              
               props.setToast_show(true)
               props.setApi_del_ter_msg('Added')
               props.onHide()
               

              }
           }
       
           //Validate
           const validate = () =>
           {
               const {
                project_title,
                owner,
                starting_date,
                due_date,
                tag,
                prority,
                link
               } = {...formData}
       
               const newErrors = {}

               const contents = modal_editor.current?.value;

               const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
  
               if(project_title === '') {newErrors.project_title = 'Please enter the project title'}
      
               if(owner === '') {newErrors.owner = 'Please enter the owner'}
      
               if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}
      
               if(due_date === '') {newErrors.due_date = 'Please select the due date'}
  
               if(tag === '') {newErrors.tag = 'Please enter the tag'}
  
               if(prority === '') {newErrors.prority = 'Please enter the prority'}
               
               //Editor
               if(contents === '<p><br></p>') 
                {
                  newErrors.content_info = 'Please enter the content'
                }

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
                owner: '',
                starting_date: '',
                due_date: '',
                tag: '',
                prority: '',
                file_name: '',
                link: ''
               })
               
              //Editor
              setContent('<p><br></p>')

               setErrors({
                project_title: '',
                owner: '',
                starting_date: '',
                due_date: '',
                content_info: '',//Editor
                tag: '',
                prority: '',
                file_name: '',
                link: ''
               })
               props.onHide()
           }

   //Text Editor 
   const modal_editor = useRef(null);

const modal_config = {
    readonly: false,
    uploader: {
      insertImageAsBase64URI: true
    },
    buttons: [
      'source', '|',
      'bold', 'italic', 'underline', '|',
      'ul', 'ol', '|',
      'outdent', 'indent', '|',
      'font', 'fontsize', 'brush', 'paragraph', '|',
      'image', 'link', '|',
      'align', 'undo', 'redo', '|',
    ],
    toolbarAdaptive: false, // Disable adaptive behavior
    removeButtons: ['table', 'file', 'video', 'preview','print','fullsize', 'eraser','speechRecognize'], // Removes additional unwanted buttons
    events: {
      afterInit: (editorInstance) => {
        modal_editor.current = editorInstance;

        // Custom button logic
        editorInstance.registerButton({
          exec: (editor) => {
            const selectedImage = editor.selection.current();
            if (selectedImage && selectedImage.nodeName === 'IMG') {
              const fileInput = document.createElement('input');
              fileInput.type = 'file';
              fileInput.accept = 'image/*';
              fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    selectedImage.src = e.target.result;
                  };
                  reader.readAsDataURL(file);
                }
              };
              fileInput.click();
            } else {
              alert('Please select an image to replace.');
            }
          }
        });
      }
    }
  };

   //End of Text Editor

   //Set the Editor focus when the error message is removed
  //  useEffect(() => {
  //   // Focus the editor on mount
  //   if (content === '<p><br></p>') {
  //       modal_editor.current.focus();
  //   }
  //   else if(content !== '<p><br></p>')
  //   {
  //     setErrors({
  //       ...errors,
  //       content_info: ''
  //     })
  //   }
  // }, [content,props.add_modal]);
  //End of set the Editor focus when the error message is removed

  //Upload Agreement
      const upload_agreeRef = useRef()
      
     
  
      const handleButtonClick = (name) => 
      {
        upload_agreeRef.current.click(); // Triggers the file input click  
      };
  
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
         New Project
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
       
       <Row>
        <Col md={4} className={styles.pms_add_input_col_right}>
         {/* Owner */}
       <Form.Group className={styles.add_form_grp}>
         <Form.Label className={styles.add_form_label}>
         Owner <span>*</span>
         </Form.Label>
         <Form.Select name='owner'
                      className={styles.add_form_input}
                      value={formData.owner}
                      style={{ color: formData.owner === "" ? "#CBCBCB" : "#000000",
                        fontSize: formData.owner === "" ? "13px" : "16px",
                        fontWeight: formData.owner === "" ? "300px" : "400",  }} 
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.owner}>
                     <option value='' disabled>Select</option>
                     <option value='Vikash Kumar'>Vikash Kumar</option>
         </Form.Select>
         <Form.Control.Feedback type='invalid'>
             {errors.owner}
         </Form.Control.Feedback>
       </Form.Group>
        </Col>

        <Col md={4} className={styles.pms_add_input_col_right}>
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

        <Col md={4}>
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
       <Form.Group className={styles.add_form_grp}>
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
         <Form.Control type='text'
                       name='prority'
                       placeholder='Enter prority'
                       className={styles.add_form_input}
                       value={formData.prority}
                       onChange={(e)=> handleChange(e)}
                       isInvalid={!!errors.prority}/>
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

export default AddPMS

