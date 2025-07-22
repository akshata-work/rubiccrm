import React, { useState } from 'react'

import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/CloseModal.module.css'
import { useSelector } from 'react-redux';

function DeleteModal(props) {

            //Token
            const auth_token = useSelector((state)=>state.crm_authData.token)
             const reg_id = useSelector((state)=>state.crm_authData.reg_id)
             const delete_lead = async () =>
                {
                    //console.log('id_val:',props.user_id)
                    props.onHide()
                    //API
                    // const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/remove/${props.user_id}`,{
                    //     method: 'DELETE',
                    //     headers: {
                    //         'Content-Type' : 'application/json',
                    //         'x-auth-token' : auth_token
                    //     }
                    // })
            
                    // const res_data = await response.json();
                    // //console.log('res_data:',res_data)
                    // if(res_data.status === '1')
                    // {
                    //   //added recently
                    //    props.setToast_show(true)
                    //    props.setApi_del_msg(res_data.message)
                    //    props.setColor('green')
                      
                    //     props.onHide()
                    // }
                    // else
                    // {   
                    //     props.setApi_del_msg(res_data.error)
                    //     props.setToast_show(true)
                    //     props.setColor('red')
                    //     props.onHide()
                    // }
                }
                const no_fun = () =>
                  {
                    props.onHide()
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
       Do you want to delete user ?
     </p>
     
     <div className={styles.close_btn_main_div}>
     <button className={styles.close_modal_yes_btn}
             onClick={()=>delete_lead()}>
        Yes
     </button>

     <button className={styles.close_modal_no_btn} onClick={()=>no_fun()}>
        No
     </button>
     </div>
   </Modal.Body>
   
 </Modal>
    </>
  )
}

export default DeleteModal
