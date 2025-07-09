import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'

import { Col, Form, Row } from 'react-bootstrap';
import { FiUpload } from 'react-icons/fi';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import ClearAttachmentTabModal from './ClearAttachmentTabModal';
import button_loader from '../../../assets/button_loader.gif'

function AttachmentTab({setToast_show,setToast_msg,setColor,task_id}) {
    //FormData
      const [formData,setFormData] = useState({
       //file_name: '',
        link: '',
        note: ''
     })
    
    
     const [errors,setErrors] = useState({
    
      //file_name: '',
      link: '',
      note: '',
      //file_name_link: ''
     })



           // OnChange
            const [clear_check,setClear_check] = useState(true)
           const handleChange = (e) =>
            {
            //   setErrors({
            //     ...errors,
            //     file_name_link: ''
            // })
               const {name,value} = e.target
               setClear_check(false)
               const newData = {...formData}
              //  if(name === 'file_name')
              //    {
              //     const selectedFile = e.target.files[0];
              //     if (selectedFile) {
              //        setFormData({
              //         ...formData,
              //         [name]: selectedFile
              //        })
              //     }
              //    }
              //    else
              //    {
                   newData[name] = value;
                   setFormData(newData) 
                //  }
        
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

            const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const role_id = useSelector((state)=>state.crm_authData.role_id)
  const [file_check,setFile_check] = useState(false)
   const [save_check,setSave_check] = useState(false)
 const handleSubmit = async(e) =>
 {
    e.preventDefault()
    setSave_check(true)
    const formerrors = validate()

    if(Object.keys(formerrors).length > 0)
    {
     setErrors(formerrors)
     setSave_check(false)
    }
    else
    {
      try
      {
        var formdata = new FormData()
          //  if(formData.file_name !== '')
          //  {
          //   formdata.append('files',formData.file_name)
          //  }
          //  if(formData.link !== '')
          //  {
            formdata.append('file_url',formData.link)
            formdata.append('file_note',formData.note)
          //  }
           formdata.append('uploaded_by',role_id)
           
              
               // Logging the FormData contents
            // for (let [key, value] of formdata.entries()) {
            //     console.log(`${key}:`, value);
            //  }

        const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/attachments/${task_id}`,{
          method: 'POST',
          headers: {
            'x-auth-token': auth_token
          },
          body: formdata
      })
      const res_data = await response.json()
      //console.log('res_data:',res_data)
      if(res_data.status === '1')
      {
        setFormData({
          //file_name: '',
          link: '',
          note: ''
         })
        setSave_check(false)
         setToast_show(true)
         setToast_msg(res_data.message)
         setColor('green')
         setFile_check(true)
         setClear_check(true)
      }
      else
      {
        setSave_check(false)
        setToast_show(true)
        setToast_msg(res_data.error)
        setColor('red')
        setClear_check(true)
      }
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
        link,
     note
      } = {...formData}
 
      const newErrors = {}
 
      const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
      
      // if((formData.file_name === '') && (formData.link === '')) 
      //    {newErrors.file_name_link = 'Please upload the attachment or enter the link'}
      
      if(link === '') 
   {newErrors.link = 'Please enter the link'}

 
       if((link !== '') && (!urlPattern.test(link)))
       {
          newErrors.link = 'Please enter valid the file link'
       }
 
      //  if((formData.link !== '') && (note === ''))
      //    {
      //       newErrors.note = 'Please enter note'
      //    }

      if(note === '')
         {
            newErrors.note = 'Please enter note'
         }
 
      return newErrors
 
  }
            
              //Close
 const [close_modal,setClose_modal] = useState(false)
      const close_fun = () => 
                 {
                    if(!clear_check)
                    {
                       setClose_modal(true)
                    }
                    
                 
                 }

  //Upload Agreement
        const upload_agreeRef = useRef()
        
       
    
        const handleButtonClick = () => 
        {
          upload_agreeRef.current.click(); // Triggers the file input click  
        };

  
        //Get Attachment
        const [attachment_url,setAttachment_url] = useState([])
        useEffect(()=>{
          setFile_check(false)
          getfile()
        },[task_id,file_check])

        const getfile = async() =>
        {
          try
          {
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/attachments/${task_id}`,{
                method: 'GET',
                headers: {
                  'Content-Type' : 'application/json',
                  'x-auth-token': auth_token
                }
               })
               const res_data = await response.json()
               //console.log('res_data_attach:',res_data)
               if(res_data.status === '1')
               {
                setAttachment_url(res_data.data)
               }
               else
               {
                setAttachment_url([])
               }
              return res_data
            }
            catch(error)
            {
              console.log('API error:',error)
            }
        }
  
  return (
    <>
      {/* Attachments */}
      <>
{/* <p className={`${styles.add_form_label} mb-0`}>
Attachment <span>*</span>
</p> */}



{/* 
<Form.Group className={styles.add_form_grp}>
<Form.Label className={styles.add_form_label}>
Upload Attachment
</Form.Label>
 <div className={styles.upload_doc_div}
  onClick={()=>handleButtonClick()}
  style={{pointerEvents: formData.link !== '' ? 'none' : 'auto'}}>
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


<p className={`${styles.add_form_label} mb-0  text-center`}>
OR
</p> */}
{/* Link */}
<Form.Group className={styles.add_form_grp}>
<Form.Label className={styles.add_form_label}>
Link <span>*</span>
</Form.Label>
<Form.Control type='text'
             name='link'
             placeholder='Enter attachment link'
             className={styles.add_form_input}
             value={formData.link}
             onChange={(e)=> handleChange(e)}
             isInvalid={!!errors.link}
             //style={{pointerEvents: formData.file_name !== '' ? 'none' : 'auto'}}
             />
<Form.Control.Feedback type='invalid'>
   {errors.link}
</Form.Control.Feedback>
</Form.Group>
{/* </Col>
</Row> */}

{/* {
    errors.file_name_link !== '' &&
    <p className='error_form_msg'>
        {errors.file_name_link}
    </p>
} */}

{/* Note */}
{/* {
    formData.link !== '' && */}
<Form.Group className={styles.add_form_grp}>
<Form.Label className={styles.add_form_label}>
Note <span>*</span>
</Form.Label>
<Form.Control as='textarea'
              rows={3}
             name='note'
             placeholder='Enter Note'
             className={`${styles.add_form_input} h-auto`}
             value={formData.note}
             onChange={(e)=> handleChange(e)}
             isInvalid={!!errors.note}/>
<Form.Control.Feedback type='invalid'>
   {errors.note}
</Form.Control.Feedback>
</Form.Group>
{/* } */}

</>

     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`} 
             onClick={(e)=>handleSubmit(e)}
             style={{pointerEvents : save_check ? 'none' : 'auto'}}
             >
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               } 
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}
       disabled={clear_check}
                style={{
                        pointerEvents: clear_check ? 'none' : 'auto'
                        }}>
        Cancel
     </button> 
     </div>


<div className='mt-4'>
    <p className={styles.comment_attach_subTask_list_title}>
      Attachment List
    </p>
    {
      attachment_url.length !== 0 ?
      <>
      {
        attachment_url.map((val,index)=>{
          return <div className='mt-4' key={index}>
      
      <a href={val.file_url ? val.file_url : ''} target="_blank" rel="noopener noreferrer" className={styles.commenter_name}>
        {val.file_url ? val.file_url : '-'}
      </a>
          </div>
        })
      }
      
      </>
      :
      <NoDataFound/>
    }
    </div>
     {
           close_modal &&
           <ClearAttachmentTabModal
           show={close_modal}
           onHide={()=>setClose_modal(false)}
           setFormData={setFormData}
           setErrors={setErrors}
           setClear_check={setClear_check}/>
         }
    </>
  )
}

export default AttachmentTab
