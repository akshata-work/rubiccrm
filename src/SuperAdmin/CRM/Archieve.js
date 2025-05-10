import React, { useState } from 'react'

import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../styles/CloseModal.module.css'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Archieve(props) {
    const navigate = useNavigate()

    //Token
    const auth_token = useSelector((state)=>state.crm_authData.token)
     const delete_lead = async (id) =>
        {
            //console.log('id_val:',id)
            //API
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/archive/${id}`,{
                method: 'PUT',
                headers: {
                    'Content-Type' : 'application/json',
                    'x-auth-token' : auth_token
                }
            })
    
            const res_data = await response.json();
            //console.log('res_data:',res_data)
            if(res_data.status === '1')
            {
                navigate('/view-clients')
                props.setToast_show(true)
                props.setApi_del_msg(res_data.message)
                props.setColor('green')
                props.onHide()
            }
            else
            {
              props.setToast_show(true)
              props.setApi_del_msg(res_data.error)
              props.setColor('red')
              props.onHide()
            }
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
          Do you want to archive ?
        </p>
        
        <div className={styles.close_btn_main_div}>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>delete_lead(props.client_id)}>
           Yes
        </button>

        <button className={styles.close_modal_no_btn} onClick={()=> no_fun()}>
           No
        </button>
        </div>
      </Modal.Body>
      
    </Modal>

    {/* {console.log('Archive loaded')} */}
    </>
  )
}

export default Archieve
