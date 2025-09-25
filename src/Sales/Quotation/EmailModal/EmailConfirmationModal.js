import React, { useRef, useState } from 'react'
import Modal from 'react-bootstrap/Modal';

//Css
import styles from '../../../styles/CloseModal.module.css'
import { useNavigate } from 'react-router-dom';

//Download pdf
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import EmailFormModal from './EmailFormModal';
import EmailQuotation from './EmailQuotation';

function EmailConfirmationModal(props) {
   const navigate = useNavigate()
   
  
   const componentRef = useRef();
   const print_open_modal = async() =>
   {
    // Wait for Print component to render
  await new Promise((resolve) => setTimeout(resolve, 300)); //This pauses function for 300milliseconds

  if (!componentRef.current) {
    console.error("componentRef not found");
    return;
  }
      const canvas = await html2canvas(componentRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10);
    const blob = pdf.output("blob");

    const file = new File([blob], `Quotation.pdf`, {
      type: "application/pdf",
    });
   

// ✅ Trigger download to user's local system
const link = document.createElement("a");
link.href = URL.createObjectURL(file);
link.download = file.name;
link.click();
URL.revokeObjectURL(link.href);

     // Send file to next modal
    email_form(file);
   }
   
  
   const email_form = (file) =>
   {
    //console.log('file:',file)
      props.setEmailFormModal(true)
      props.setEmail_file(file)
      props.onHide()
   }

   

   //No
   const no_fun = () =>
   {
    props.onHide()
    navigate('/view-quotations')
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
          Do you want to send mail?
        </p>
        
        <div className={styles.close_btn_main_div}>
        <button className={styles.close_modal_yes_btn}
                onClick={()=>print_open_modal()}>
           Yes
        </button>

        <button className={styles.close_modal_no_btn} onClick={()=>no_fun()}>
           No
        </button>
        </div>
      </Modal.Body>
      
    </Modal>

    {/* Download pdf */}
    {/* Hidden render of PDF content for export */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div ref={componentRef}>
          <EmailQuotation download_id={props.quotation_id} />
        </div>
      </div>

    

    
    </>
  )
}

export default EmailConfirmationModal
