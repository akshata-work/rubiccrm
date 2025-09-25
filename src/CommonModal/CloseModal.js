import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../styles/CloseModal.module.css'
import { useNavigate } from 'react-router-dom';

function CloseModal(props) {
    const navigate = useNavigate()

    const close_yes = () =>
    {
      if(props.name)
      {
      if(props.name === 'client')
      {
        sessionStorage.removeItem('add_client');
      }
      else if(props.name === 'lead')
      {
        sessionStorage.removeItem('add_lead');
      }

      }
      navigate(props.path)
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
          Do you want to go back?
        </p>
        
        <div className={styles.close_btn_main_div}>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>close_yes()}>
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
