import React from 'react'

//Css
import styles from '../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import { Modal } from 'react-bootstrap'
import { IoClose } from 'react-icons/io5'

function CreateAutoTaskModal(props) {

  //Close
  const close_fun = () =>
  {
    props.onHide()
  }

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
         Create Auto Task
         </p>

         <IoClose className={styles.timeline_modal_icon} onClick={()=>close_fun()}/>
       
   </Modal.Header>
   <Modal.Body>
    {/* Check box design */}
    
    {/* End of Check box design */}
     <div className={styles.add_btn_main_div}>
     <button className={`${styles.save_btn} tbl_add_btn`}>
        Save
     </button>

     <button className={styles.close_btn} onClick={()=>close_fun()}>
        Cancel
     </button>
     </div>
   </Modal.Body>
   
 </Modal>


 </>
  )
}

export default CreateAutoTaskModal
