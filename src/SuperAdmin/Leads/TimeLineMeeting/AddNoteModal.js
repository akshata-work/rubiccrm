import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/Leads/TimelineModal.module.css'

//Icons
import { IoClose } from "react-icons/io5";
import { Form } from 'react-bootstrap';
import { useState } from 'react';

function AddNoteModal(props) {
    //FormData
    const [formData,setFormData] = useState({
       note: ''
    })

    const [errors,setErrors] = useState({})


    // OnChange
    const handleChange = (e) =>
    {
       const {name,value} = e.target
       const newData = {...formData}
       newData[name] = value;
       setFormData(newData)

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
            note: ''
        })

        props.onHide()
       }
    }

    //Validate
    const validate = () =>
    {
        const {
            note
        } = {...formData}

        const newErrors = {}

        if(note === '') {newErrors.note = 'Please enter the note'}

        return newErrors

    }

    //Close
    const close_fun = () => 
    {
        setFormData({
            note: ''
        })

        setErrors({
            note: null
        })
        props.onHide()
    }
  return (
    <>
        <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.timeline_modal}>
      <Modal.Header className='d-flex justify-content-between align-items-center'>
       <p className={styles.timeline_modal_title}>
            Add Note
            </p>

            <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
          
      </Modal.Header>
      <Modal.Body>
       
      <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note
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
        <div className='d-flex justify-content-center'>
        <button className='tbl_add_btn' onClick={(e)=>handleSubmit(e)}>
           Save
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default AddNoteModal
