import React from 'react'
import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../../../styles/CloseModal.module.css'

function ClearEditData(props) {
    //Yes
    const yes_fun = () =>
    {
      props.setClear_check(true)
        props.setFormData({
        client_id:'',
        service_name: '',
        server_name: '',
        package_name: '',
        sub_service_id: '',
        pay_cycle: "",
        starting_date: "",
        end_date: '',
        timelines: "",
        cost: "",
        assigned_to: ''
     })

     props.setErrors({
        client_id:'',
        service_name: '',
        server_name: '',
        package_name: '',
        sub_service_id: '',
        pay_cycle: "",
        starting_date: "",
        end_date: '',
        timelines: "",
        cost: "",
        assigned_to: ''
     })

     props.onHide()
     props.editOnHide()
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

export default ClearEditData
