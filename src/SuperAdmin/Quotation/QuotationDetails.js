import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import GetQuotationAPI from './GetQuotationAPI';

//Css
import styles from '../styles/Quotation/DetailsQuotation.module.css'
import Loader from '../../CommonComponents/Loader';
import { Col, Row, Table } from 'react-bootstrap';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { GetFirstLetters } from '../../CommonFunctions/GetFirstLetters';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import useGetServices from '../../CustomHooks/useGetServices';
import { format } from 'date-fns';
import { QuotationPaymentStatus } from '../../CommonData/QuotationPaymentStatus';
import UpdatePaymetStatus from './UpdatePaymetStatus';
import MessageToast from '../CommonComponent/MessageToast';

function QuotationDetails() {
    //Calling the details api
    const location = useLocation()
    const navigate = useNavigate()
    const [quotationId,setQuotationId] = useState()
    const [update_pay_status,setUpdate_pay_status] = useState(false)
    useEffect(()=>{
                if(location.state !== null)
                {
                  const {quotation_id} = location.state;
                  if(quotation_id !== '')
                  {
                    setQuotationId(quotation_id)
                    get_quotation_fun(quotation_id)
                  }
                }
                else
                {
                  navigate('/view-quotations')
                }
               },[location,update_pay_status])
     //Token
               const auth_token = useSelector((state) => state.crm_authData.token)
               const [quotationData,setQuotationData] = useState([])
               const [quotationItem,setQuotationItem] = useState([])
               const [loading,setLoading] = useState(false)
            const get_quotation_fun = async (id) =>
            {
               const res_data = await GetQuotationAPI(id,auth_token)
               //console.log('res_data_quotation:',res_data)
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
                navigate('/view-quotations')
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
        navigate('/edit-quotation',{
            state: {
              edit_id_val: quotationId
            }
          })
    }

    const normalizeAddr = (str = "") =>
      String(str)
        .replace(/[，؛;]+/g, ",")            // normalize any odd punctuation
        .replace(/\s*,\s*(?:,\s*)+/g, ", ")  // collapse multiple commas into one
        .replace(/\s*,\s*/g, ", ")           // ensure single space after comma
        .replace(/^,|,$/g, "")               // trim leading/trailing commas
        .trim();
        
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
  
  
  //Get Gst amount
  const gst_amt = (sub_total,gst_per) =>
  {
    if(sub_total && gst_per)
    {
    const gst_total = (parseFloat(sub_total) * parseInt(gst_per))/100
    return `₹${gst_total.toFixed(2)}`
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
            quotationData.quotation_number !== 'undefined' && quotationData.quotation_number !== null ?
          GetFirstLetters(quotationData.quotation_number) :'-'
          }
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>
                {
                   quotationData.quotation_number !== 'undefined' && quotationData.quotation_number !== null ?
                   quotationData.quotation_number : '-'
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
          Edit Quotation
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
           Quotation Date
           </p>
           </Col>
            
           <Col md={7} xs={6}>
           <p className={styles.detail_content_info}>
           {
               quotationData.quotation_date ?
              format(new Date(quotationData.quotation_date),'dd-MM-yyyy') : '-'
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
          <th>Name</th>
          <th>Service</th>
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
              val.service_id !== 'undefined' && val.service_id !== null ?
              get_service(val.service_id) : '-'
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
        <td colSpan={5}></td>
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
        <td colSpan={5}></td>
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
          <td colSpan={5}></td>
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
          <td colSpan={5}></td>
          <td className={styles.sub_gst_total_td}>
          GST Amount :
          </td>
          <td>

            {quotationData
                          ? quotationData.gst_percentage ? 
                            gst_amt(quotationData.sub_total,
                                    quotationData.gst_percentage)
                            : "-"
                          : "-"}
          </td>
        </tr>
        </>
        }

        <tr>
          <td colSpan={5}></td>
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
              quotation_id={quotationId}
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

export default QuotationDetails
