import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../styles/Leads/CloseModal.module.css'
import { useNavigate } from 'react-router-dom';

function CloseModal(props) {
    const navigate = useNavigate()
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
          Do you want to go back?
        </p>
        
        <div className='d-flex gap-2 justify-content-center'>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>navigate("/view-leads")}>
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

export default CloseModal
