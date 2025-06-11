import React from 'react'
import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/CloseModal.module.css'
import { useNavigate } from 'react-router-dom';

function ClearPMSDataModal(props) {
  const navigate = useNavigate()
  //Yes
    const yes_fun = () =>
    {
        props.setClear_check(true)
        props.setFormData({
          project_title: '',
          client_id: '',
          department_id: '',
          project_manager_id: '',
          starting_date: '',
          due_date: '',
          project_description: '',
          tag: '',
          prority: '',
     })

     props.setErrors({
         project_title: '',
         client_id: '',
         department_id: '',
         project_manager_id: '',
         starting_date: '',
         due_date: '',
         project_description: '',
         tag: '',
         prority: '',
     })
     
     if(props.name === 'edit')
     {
       props.onHide()
     }
     else
     {
        navigate('/pms')
     }
     
     
     if(props.name === 'edit')
     {
       props.addOnHide()
     }
     

    }
  return (
    <>
      <Modal
      {...props}
      size="sm"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.close_modal}>
      <Modal.Header>
        <Modal.Title>
          Confirmation
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          Do you want to clear data?
        </p>
        
        <div className={styles.close_btn_main_div}>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>yes_fun()}>
           Yes
        </button>

        <button className={styles.close_modal_no_btn} onClick={props.onHide}>
           No
        </button>
        </div>
      </Modal.Body>
      
    </Modal>
    </>
  )
}

export default ClearPMSDataModal
