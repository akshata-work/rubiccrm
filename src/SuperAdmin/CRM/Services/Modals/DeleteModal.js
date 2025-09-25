import React, { useState } from 'react'

import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../../../styles/CloseModal.module.css'
import { useSelector } from 'react-redux';

function DeleteModal(props) {

            //Token
            const auth_token = useSelector((state)=>state.crm_authData.token)
             const reg_id = useSelector((state)=>state.crm_authData.reg_id)
            const [api_local_msg,setApi_local_msg] = useState('')
             const delete_lead = async (id) =>
                {
                    //console.log('id_val:',id)
                    //API
                    const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/remove/${props.service_id}`,{
                        method: 'DELETE',
                        headers: {
                            'Content-Type' : 'application/json',
                            'x-auth-token' : auth_token
                        }
                    })
            
                    const res_data = await response.json();
                    //console.log('res_data:',res_data)
                    if(res_data.status === '1')
                    {
                      //added recently
                      props.setApi_del_ter_msg(res_data.message)
                      props.setToast_show(true)
                      props.setColor('green')
                      
                        props.onHide()
                    }
                    else
                    {   
                       if(res_data.message) //This is when if the service is in ongoing state than it ca't be removed message comes
                       {
                        props.onHide()
                        props.setApi_del_ter_msg(res_data.message)
                        props.setToast_show(true)
                        props.setColor('red')
                        props.onHide()
                       }
                       else
                       {
                        props.setApi_del_ter_msg(res_data.error)
                        props.setToast_show(true)
                        props.setColor('red')
                        props.onHide()
                       }
                    }
                }
                const no_fun = () =>
                  {
                    props.setApi_del_ter_msg('')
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
       Do you want to delete service ?
     </p>

     {
         api_local_msg !== '' &&
         <p className='error_form_msg'>
             {api_local_msg}
         </p>
     }
     
     <div className={styles.close_btn_main_div}>
     <button className={styles.close_modal_yes_btn}
             onClick={()=>delete_lead(props.service_id)}>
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
