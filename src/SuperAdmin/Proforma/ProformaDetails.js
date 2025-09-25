import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

//Css
import styles from '../styles/Quotation/DetailsQuotation.module.css'
import Loader from '../../CommonComponents/Loader';
import { Col, Row, Table } from 'react-bootstrap';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import useGetServices from '../../CustomHooks/useGetServices';
import GetProformaDetailAPI from './GetProformaDetailAPI';
import { QuotationPaymentStatus } from '../../CommonData/QuotationPaymentStatus';
import MessageToast from '../CommonComponent/MessageToast';
import UpdatePaymetStatus from './UpdatePaymetStatus';

function ProformaDetails() {
      //Calling the details api
        const location = useLocation()
        const navigate = useNavigate()
        const [proformaId,setProformaId] = useState()
         const [update_pay_status,setUpdate_pay_status] = useState(false)
        useEffect(()=>{
                    if(location.state !== null)
                    {
                      const {proforma_id} = location.state;
                      if(proforma_id !== '')
                      {
                        setProformaId(proforma_id)
                        get_quotation_fun(proforma_id)
                      }
                    }
                    else
                    {
                      navigate('/view-proforma')
                    }
                   },[location,update_pay_status])
         //Token
                   const auth_token = useSelector((state) => state.crm_authData.token)
                   const [quotationData,setQuotationData] = useState([])
                   const [quotationItem,setQuotationItem] = useState([])
                   const [loading,setLoading] = useState(false)
                const get_quotation_fun = async (id) =>
                {
                   const res_data = await GetProformaDetailAPI(id,auth_token)
                   //console.log('res_data_proforma_detail_id:',res_data)
                   if(res_data.status === '1')
                   {
                    const data_quotation = res_data.data.quotation
                    const data_items = res_data.data.items
                    setQuotationData(data_quotation)
                    setQuotationItem(data_items)
    
                    setLoading(true)
                   }
                   else
                   {
                    navigate('/view-proforma')
                   }
                }
        
        //Get Service
        const service_arr = useGetServices()
        const get_service = (id) =>
        {
            if(service_arr.length !== 0)
            {
                const result = service_arr.filter((val)=>val.id === id)
                if(result.length !== 0)
                  {
                      return result[0].service_name
                  }
                  else
                  {
                      return ''
                  } 
            }
        }
       
        //Edit
        const edit_fun = () =>
        {
          //console.log('detail_id:',proformaId)
            navigate('/edit-proforma',{
                state: {
                  edit_id_val: proformaId
                }
              })
        }

         //Status
            const status_arr = QuotationPaymentStatus
            const get_status_fun = (id) =>
            {
              if(status_arr.length !== 0)
              {
                const result = status_arr.filter((val)=>val.value === id)
                if(result.length !== 0)
                {
                  return result[0].name
                }
              }
            }

             //Toast
                          const [toast_show,setToast_show] = useState(false)
                          const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
                          const [color,setColor] = useState('')
                    const update_pay_status_fun = () =>
                    {
                        setUpdate_pay_status(true)
                    }
  
                    const normalizeAddr = (str = "") =>
                      String(str)
                        .replace(/[，؛;]+/g, ",")            // normalize any odd punctuation
                        .replace(/\s*,\s*(?:,\s*)+/g, ", ")  // collapse multiple commas into one
                        .replace(/\s*,\s*/g, ", ")           // ensure single space after comma
                        .replace(/^,|,$/g, "")               // trim leading/trailing commas
                        .trim();

  //GST Amount
  const get_gst_amt = (subtotal,gst_percentage) =>
  {
    if(gst_percentage && subtotal)
    {
      const amount = parseFloat(subtotal)
      const gst = (amount * parseInt(gst_percentage)) / 100;
      return `₹${gst.toFixed(2)}`;
    }
   
  }
  return (
    <>
    {
      loading ?
      <>
    {/* Top Bar */}
    <div className={styles.top_bar_main_div}>
      {/* User Info */}
      <div className='d-flex gap-3 align-items-center'>
        <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

        <div className='d-flex gap-2 align-items-center'>
          <div className={styles.dummy_name_div}>
          {
            quotationData.invoice_number !== 'undefined' && quotationData.invoice_number !== null ?
          GetFirstLetters(quotationData.invoice_number) :'-'
          }
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>
                {
                   quotationData.invoice_number !== 'undefined' && quotationData.invoice_number !== null ?
                   quotationData.invoice_number : '-'
                }
              </span>
              </p>
          </div>
        </div>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
          {/* Update Payment Status */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>update_pay_status_fun()}>
          Update Payment Status
         </button>

          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>edit_fun()}>
          Edit Proforma
         </button>

      </div>
    </div>
    {/* End of Top Bar */}

    {/* Content */}
      {/* Client Information */}
      <div className={styles.detail_content_main_div}>
          <p className={styles.detail_content_main_title}>
          Quotation Information
          </p>
          <Row>
              <Col md={6}>
          <Row>
              <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Client name
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              quotationData.client_name !== 'undefined' && quotationData.client_name !== null ?
              quotationData.client_name : '-'
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Invoice Date
           </p>
           </Col>
            
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
               quotationData.invoice_date !== 'undefined' && quotationData.invoice_date !== null ?
              quotationData.invoice_date : '-'
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Validity Date
           </p>
           </Col>
           
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              
              quotationData.validity_date !== 'undefined' && quotationData.validity_date !== null ?
              quotationData.validity_date : '-'
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Status
           </p>
           </Col>

           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
              quotationData.payment_status !== 'undefined' && quotationData.payment_status !== null ?
              get_status_fun(quotationData.payment_status) : '-'
            }
           </p>
           </Col>
          </Row>

          <Row>
          <Col md={5} xs={6}>
           <p className={styles.detail_content_title}>
           Address
           </p>
           </Col>
           
           <Col md={7} xs={6}>
          <p className={styles.detail_content_info}>
  {quotationData.address && quotationData.address !== "undefined"
    ? normalizeAddr(quotationData.address)
    : "-"}
</p>
           </Col>
          </Row>
          
              </Col>
         
          </Row>
        
      </div>


       {/* Coordination Point */}
       {
        quotationItem.length !== 0 &&
       <div className={styles.detail_content_main_div}>
        <p className={styles.detail_content_main_title}>
         Item Information
        </p>
          
          <div className={styles.detail_table_main_div}>
        <Table className={styles.detail_table} responsive>
      <thead>
        <tr>
            <th></th>
          <th>Item Name</th>
          <th>Quantity</th>
          <th>Unit</th>
          <th>Rate</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {
            quotationItem.map((val,index)=>{
                return  <tr key={index}>
                <td>{index+1}</td>
                <td>
                {
              val.item_name ?
              <div style={{ whiteSpace: 'pre-line' }}>
    {val.item_name}
  </div>
              : '-'
            }
                </td>

                <td>
                {
              val.quantity !== 'undefined' && val.quantity !== null ?
              val.quantity : '-'
            }
                </td>
                <td>
                {
              val.unit !== 'undefined' && val.unit !== null ?
              val.unit : '-'
            }
                </td>
                <td>
                {
                  val.rate !== 'undefined' && val.rate !== null ?
                  val.rate : '-'
                }
            </td>

            <td>
            {
                  val.amount !== 'undefined' && val.amount !== null ?
                  `₹${val.amount}` : '-'
                }
            </td>

              </tr>
            })
        }
      {
          quotationData.discount &&
         <tr>
        <td colSpan={4}></td>
          <td className={styles.sub_gst_total_td}>
          Discount Percentage: 
          </td>
          <td>
           {
               quotationData.discount ?
               `${quotationData.discount}%` : '-'
            }
          </td>
        </tr>
        }
<tr>
        <td colSpan={4}></td>
          <td className={styles.sub_gst_total_td}>
          Subtotal : 
          </td>
          <td>
           {
               quotationData.sub_total !== 'undefined' && quotationData.sub_total !== null ?
              `₹${quotationData.sub_total}` : '-'
            }
          </td>
        </tr>
        {
          quotationData.includes_gst === true &&
          <>
        <tr>
          <td colSpan={4}></td>
          <td className={styles.sub_gst_total_td}>
          GST Percentage :
          </td>
          <td>
          {
               quotationData.gst_percentage !== 'undefined' && quotationData.gst_percentage !== null ?
              `${quotationData.gst_percentage}%` : '-'
            }
          </td>
        </tr>

        <tr>
          <td colSpan={4}></td>
          <td className={styles.sub_gst_total_td}>
          GST Amount :
          </td>
          <td>

            {quotationData
                          ? quotationData.gst_percentage ? 
                          get_gst_amt(quotationData.sub_total,
                                      quotationData.gst_percentage)
                              : '-'
                          : "-"}
          </td>
        </tr>
        </>
        }

        <tr>
          <td colSpan={4}></td>
          <td className={styles.sub_gst_total_td}>
          Total : 
          </td>
          <td>
          {
               quotationData.total !== 'undefined' && quotationData.total !== null ?
              `₹${quotationData.total}` : '-'
            }
          </td>
        </tr>
       
      </tbody>
        </Table>
       </div>
       
        
      </div>
       }
       {/* End of Item */}

      


    {/* End of Content */}


      {/* {console.log('clientid:',clientId)} */}

      {/* Moadal */}
                    {
                    update_pay_status &&
                    <UpdatePaymetStatus
                    show={update_pay_status}
                    onHide={()=>setUpdate_pay_status(false)}
                    proformaId={proformaId}
                    setToast_show={setToast_show}
                    setApi_del_msg={setApi_del_ter_msg}
                    setColor={setColor}/>
                  }
            
                   {
                        toast_show &&
                      <MessageToast
                        show={toast_show}
                        setShow={setToast_show}
                        api_msg={api_del_ter_msg}
                      color={color}/>
                      }
      </>
      :
      <Loader/>
    }
  </>
  )
}

export default ProformaDetails
