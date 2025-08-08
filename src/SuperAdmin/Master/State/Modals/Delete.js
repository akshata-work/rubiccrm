import React, { useState } from 'react'

import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../../../styles/CloseModal.module.css'
import { useSelector } from 'react-redux';

function Delete(props) {
      //Token
                const auth_token = useSelector((state)=>state.crm_authData.token)
                 const delete_lead = async () =>
                    {
                        //console.log('id_val:',id)
                       //Remove once api is recived
                        props.onHide()
                        props.setApi_del_msg('Deleted Successfully')
                        props.setToast_show(true)
                        props.setColor('green')
                        //API
                      //   try
                      //   {
                          
                      //   const response = await fetch(`${process.env.REACT_APP_BASE_URL}departments/delete/${props.state_id}`,{
                      //       method: 'PUT',
                      //       headers: {
                      //           'Content-Type' : 'application/json',
                      //           'x-auth-token' : auth_token
                      //       }
                      //   })
                
                      //   const res_data = await response.json();
                      //   //console.log('res_data_delete:',res_data) //when the department delete is added on the status changes the department does'nt get deleted
                      //   if(res_data.status === '1')
                      //   {
                      //       props.onHide()
                      //       props.setApi_del_msg(res_data.message)
                      //       props.setToast_show(true)
                      //       props.setColor('green')
                      //   }
                      //   else
                      //   {   
                      //     props.setApi_del_msg(res_data.error)
                      //     props.setToast_show(true)
                      //     props.setColor('red')
                      //     props.onHide()
                      //   }
                      // }
                      // catch(error)
                      // {
                      //   console.error('API error:',error)
                      // }
                    }
                    const no_fun = () =>
                      {
                        props.setApi_del_msg('')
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
       Do you want to delete state?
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

export default Delete
