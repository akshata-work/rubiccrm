import React, { useRef, useState } from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'

import { Col, Form, Row } from 'react-bootstrap';
import { FiUpload } from 'react-icons/fi';

function AttachmentTab({setToast_show,setToast_msg}) {
    //FormData
     const [formData,setFormData] = useState({
        file_name: '',
        link: ''
   })

   const [errors,setErrors] = useState({})


           // OnChange
           const handleChange = (e) =>
            {
                setFile_check(false)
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
                     
     
                    setFormData({
                     file_name: '',
                     link: ''
                    })
     
                    setToast_show(true)
                    setToast_msg('Added')
                    
     
                   }
                }
            
                //Validate
                const [file_check,setFile_check] = useState(false)
                const validate = () =>
                {
                    const {
                     file_name,
                     link
                    } = {...formData}
            
                    const newErrors = {}
     
     
                    const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
                     
                    if((file_name === '') && (link === ''))
                    {
                        setFile_check(true)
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
                    setToast_msg('')
                    setFormData({
                    file_name: '',
                    link: ''
                    })

                    setErrors({
                        file_name: '',
                        link: ''
                        })
                }

  //Upload Agreement
        const upload_agreeRef = useRef()
        
       
    
        const handleButtonClick = (name) => 
        {
          upload_agreeRef.current.click(); // Triggers the file input click  
        };
  return (
    <>
      {/* Attachments */}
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
       {
        file_check &&
        <p className='error_form_msg'>
            Please Upload file
        </p>
       }
   

     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
        Save
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}>
        Cancel
     </button> 
     </div>
    </>
  )
}

export default AttachmentTab
