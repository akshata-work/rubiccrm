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
function ProformaDetails() {
      //Calling the details api
        const location = useLocation()
        const navigate = useNavigate()
        const [proformaId,setProformaId] = useState()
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
                   },[location])
         //Token
                   const auth_token = useSelector((state) => state.crm_authData.token)
                   const [quotationData,setQuotationData] = useState([])
                   const [quotationItem,setQuotationItem] = useState([])
                   const [loading,setLoading] = useState(false)
                const get_quotation_fun = async (id) =>
                {
                   const res_data = await GetProformaDetailAPI(id,auth_token)
                   console.log('res_data_proforma:',res_data)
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
                return result[0].service_name
            }
        }
       
        //Edit
        const edit_fun = () =>
        {
            navigate('/edit-proforma',{
                state: {
                  edit_id_val: proformaId
                }
              })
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
          GetFirstLetters(quotationData.quotation_number) :''
          }
          </div>

          <div>
              <p className={styles.top_bar_lead_name}>
              <span>
                {
                   quotationData.quotation_number !== 'undefined' && quotationData.quotation_number !== null ?
                   quotationData.quotation_number : ''
                }
              </span>
              </p>
          </div>
        </div>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
       
          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>edit_fun()}>
          Edit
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
              quotationData.client_name : ''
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
               quotationData.quotation_date !== 'undefined' && quotationData.quotation_date !== null ?
              quotationData.quotation_date : ''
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
              quotationData.validity_date : ''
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
              CapitalizeFirstLetter(quotationData.payment_status) : ''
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
           {
              quotationData.address !== 'undefined' && quotationData.address !== null ?
              quotationData.address : ''
            }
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
              val.item_name !== 'undefined' && val.item_name !== null ?
              val.item_name : ''
            }
                </td>
                <td>
                {
              val.service_id !== 'undefined' && val.service_id !== null ?
              get_service(val.service_id) : ''
            }
                </td>
                <td>
                {
              val.quantity !== 'undefined' && val.quantity !== null ?
              val.quantity : ''
            }
                </td>
                <td>
                {
              val.unit !== 'undefined' && val.unit !== null ?
              val.unit : ''
            }
                </td>
                <td>
                {
                  val.rate !== 'undefined' && val.rate !== null ?
                  val.rate : ''
                }
            </td>

            <td>
            {
                  val.amount !== 'undefined' && val.amount !== null ?
                  `₹${val.amount}` : ''
                }
            </td>

              </tr>
            })
        }
       
      </tbody>
        </Table>
       </div>
       
       {/* Sub total */}
        <p className={styles.detail_service_total}>
        Subtotal : {
               quotationData.sub_total !== 'undefined' && quotationData.sub_total !== null ?
              `₹${quotationData.sub_total}` : ''
            }
        </p>
       {/* Gst Percent */}
        <p className={styles.detail_service_total}>
         GST Percentage : {
               quotationData.gst_percentage !== 'undefined' && quotationData.gst_percentage !== null ?
              `${quotationData.gst_percentage}%` : ''
            }
        </p>

         {/* Total */}
         <p className={styles.detail_service_total}>
        Total : {
               quotationData.total !== 'undefined' && quotationData.total !== null ?
              `₹${quotationData.total}` : ''
            }
        </p>
        
      </div>
       }
       {/* End of Item */}

      


    {/* End of Content */}


      {/* {console.log('clientid:',clientId)} */}
      </>
      :
      <Loader/>
    }
  </>
  )
}

export default ProformaDetails
