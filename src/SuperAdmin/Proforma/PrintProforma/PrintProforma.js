import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/PrintLayout/PrintLayout.module.css'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'

import {format} from 'date-fns'
import GetProformaDetailAPI from '../GetProformaDetailAPI'
import { GetClientDetailAPI } from '../../CRM/GetClientDetailAPI'

function PrintProforma({download_id,trigger,onReadyToPrint}) {
      const auth_token = useSelector((state) => state.crm_authData.token)
    
        //Get Details
        const [detail,setDetail] = useState({})
        useEffect(()=>{
            //console.log('download_id:',download_id)
            if (download_id) {
                getDetails();
              }
            }, [download_id, trigger]); // also depends on trigger now
       
        const getDetails = async() =>
        {
           const res_data = await GetProformaDetailAPI(download_id,auth_token)
           //console.log('res_data_proforma_print:',res_data)
           if(res_data.status === '1')
           {
             setDetail(res_data.data)
             
            //  if(Object.keys(res_data.data || {}).length > 0)
            //  {
            //   if(res_data.data.quotation.client_id)
            //   {
            //     get_client_details(res_data.data.quotation.client_id)
            //   }
            //  }
           }
           else
           {
            setDetail({})
           }
        }

        const [clientData,setClientData] = useState({})
            const get_client_details = async (id) =>
            {
                const res_data = await GetClientDetailAPI(id,auth_token)
                console.log('res_data_detail:',res_data)
                if(res_data.status === '1')
                {
                  if(Object.keys(res_data.data || {}).length > 0)
                  {
                   return ''
                  }
                }
                else
                {
                 return ''
                }
            }
    
        useEffect(() => {
            if (detail && Object.keys(detail).length > 0) {
              onReadyToPrint?.(); // callback to trigger print
            }
          }, [detail]);
  return (
    <>
    {
        Object.keys(detail || {}).length > 0 &&
    <div className={styles.print_layout_main_div}>
      {/* Company details */}
      <div className='d-flex justify-content-between'>
        <div>
            <img src={logo} alt='logo' className={styles.print_logo}/>

            <p className={styles.print_addr}>
            Rubiq Solutions Pvt. Ltd.<br/>
            Office No. 604,605 & 606,<br/>
            6th Floor, Dempo Tower, EDC Complex, Patto Plaza,<br/>
            Panjim, Goa. PIN - 403001
            </p>
        </div>

        <div>
            <p className={styles.print_data_title}>
            Invoice No.: <span>
            {
                detail.quotation ?
                detail.quotation.invoice_number !== 'undefined' && 
                detail.quotation.invoice_number !== null ? detail.quotation.invoice_number : '' : ''
            }
            </span>
            </p>

            <p className={styles.print_data_title}>
            Dated: <span>{
                               detail.quotation ?
                               detail.quotation.invoice_date !== 'undefined' && 
                               detail.quotation.invoice_date !== null ? 
                               format(new Date(detail.quotation.invoice_date),'MM-dd-yyyy') : '' : ''}</span>
            </p>

            <p className={styles.print_data_title}>
            Valid Upto: <span>{
                               detail.quotation ?
                               detail.quotation.validity_date !== 'undefined' && 
                               detail.quotation.validity_date !== null ? 
                               format(new Date(detail.quotation.validity_date),'MM-dd-yyyy') : '' : ''}</span>
            </p>

            <p className={`${styles.print_data_title} mt-3`}>
              To:
            </p>

            <p className={styles.print_addr}>
            {
               detail.quotation ?
                detail.quotation.client_name !== 'undefined' && 
                detail.quotation.client_name !== null ? detail.quotation.client_name : '' : ''
            },
            {/* {
               detail.quotation ?
               get_client_details(detail.quotation.client_id): ''
            },  */}
            {
               detail.quotation ?
                detail.quotation.address !== 'undefined' && 
                detail.quotation.address !== null ? detail.quotation.address : '' : ''
            }
            </p>
        </div>

      </div>

      {/* Item Information */}
      {
           detail.items && detail.items.length !== 0 &&
      <>
        <Table className={styles.print_tbl}>
          <thead>
            <tr>
                <th></th>
                <th>
                    Item
                </th>

                <th className='text-end'>
                    Quantity
                </th>

                <th className='text-end'>
                    Rate
                </th>

                <th className='text-end'>
                    Amount(Rs)
                </th>
            </tr>
          </thead>
          <tbody>
            {
               detail.items.map((val,index)=>{
                return <tr key={index}>
                <td>{index+1}</td>
                <td>
                    {
                        val.item_name !== 'undefined' && 
                        val.item_name !== null ? val.item_name : ''
                    }
                </td>
                <td className='text-end'>
                    {
                        val.quantity !== 'undefined' && 
                        val.quantity !== null ? val.quantity : ''
                    }
                </td>
                <td className='text-end'>
                    {
                        val.rate !== 'undefined' && 
                        val.rate !== null ? val.rate : ''
                    }
                </td>
                <td className='text-end'>
                    {
                        val.amount !== 'undefined' && 
                        val.amount !== null ? val.amount : ''
                    }
                </td>
                </tr>
               }) 
            }

<tr>
          <td colSpan={4} className={styles.sub_gst_total_td}>
          Subtotal : 
          </td>
          <td className='text-end border-0'>
          {
                    detail.quotation ?
                    detail.quotation.sub_total !== 'undefined' && 
                    detail.quotation.sub_total !== null ? `₹${detail.quotation.sub_total}` : '' : ''
                  }
          </td>
        </tr>
        {
          detail.quotation.includes_gst === true &&
        <tr>
          <td colSpan={4} className={styles.sub_gst_total_td}>
          GST Percentage :
          </td>
          <td className='text-end border-0'>
          {
                              detail.quotation ?
                             detail.quotation.gst_percentage !== 'undefined' && 
                             detail.quotation.gst_percentage !== null ? `${detail.quotation.gst_percentage}%` : '' : ''
                            }
          </td>
        </tr>
        }

        <tr>
          <td colSpan={4} className={`${styles.sub_gst_total_td} ${styles.print_grand_total_amt}`}>
          GRAND TOTAL (Rs) : 
          </td>
          <td className={`${styles.print_grand_total_amt} text-end border-0`}>
          {
           detail.quotation ?
                    detail.quotation.total !== 'undefined' && 
                    detail.quotation.total !== null ? `₹${detail.quotation.total}` : '' : ''
                  }
          </td>
        </tr>
          </tbody>
        </Table>
        
      </>
        }
        
        {/* Terms & Condition */}
        <div className={styles.print_terms_condition_div}>
        <p className={styles.print_term_title}>
        Terms & Conditions
        </p>
        <ul className={styles.print_terms_ul}>
            <li>
            Payment Terms: {detail.quotation ?
                detail.quotation.terms !== 'undefined' && 
                detail.quotation.terms !== null ? detail.quotation.terms : '' : ''
            }
            </li>
        </ul>
        </div>
    </div>
    }
    {/* {console.log(clientData.company_name)} */}
    </>
  )
}

export default PrintProforma
