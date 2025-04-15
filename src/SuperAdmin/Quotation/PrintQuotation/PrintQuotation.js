import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/PrintLayout/PrintLayout.module.css'
import GetQuotationAPI from '../GetQuotationAPI'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'

import {format} from 'date-fns'

function PrintQuotation({download_id,trigger,onReadyToPrint}) {
     const auth_token = useSelector((state) => state.crm_authData.token)

    //Get Details
    const [detail,setDetail] = useState({})
    useEffect(()=>{
        if (download_id) {
            getDetails();
          }
        }, [download_id, trigger]); // also depends on trigger now
   
    const getDetails = async() =>
    {
       const res_data = await GetQuotationAPI(download_id,auth_token)
       console.log('res_data_print:',res_data)
       if(res_data.status === '1')
       {
         setDetail(res_data.data)
       }
       else
       {
        setDetail({})
       }
    }

    useEffect(() => {
        if (detail && Object.keys(detail).length > 0) {
          onReadyToPrint?.(); // callback to trigger print
        }
      }, [detail]);

    //Get total
    const get_total_fun = () =>
    {
        if(detail.items.length !== 0)
        {
            const total = detail.items.reduce((sum, amt) => amt.amount !== 'undefined' && amt.amount !== null ? 
            sum + parseFloat(amt.amount) : 
            sum, 0).toFixed(2);
            return total
        }
    }

    const get_gst_fun = () =>
    {
        if(detail.items.length !== 0)
        { 
            const total = get_total_fun()
            const base = total / 1.18;
            const gst = total - base;
            return gst.toFixed(2)
        }
    }

    const get_grand_total = () =>
    {
        const total = parseFloat(get_total_fun()) + parseFloat(get_gst_fun())
        return total
    }

  return (
    <>
    {
        Object.keys(detail).length > 0 &&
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
            Quotation No.: <span>QT5317</span>
            </p>

            <p className={styles.print_data_title}>
            Dated: <span>{detail.quotation.created_at !== 'undefined' && 
                               detail.quotation.created_at !== null ? 
                               format(new Date(detail.quotation.created_at),'MM-dd-yyyy') : ''}</span>
            </p>

            <p className={styles.print_data_title}>
            Valid Upto: <span>{detail.quotation.validity_date !== 'undefined' && 
                               detail.quotation.validity_date !== null ? 
                               format(new Date(detail.quotation.validity_date),'MM-dd-yyyy') : ''}</span>
            </p>

            <p className={`${styles.print_data_title} mt-3`}>
              To:
            </p>

            <p className={styles.print_addr}>
            {
                detail.quotation.address !== 'undefined' && 
                detail.quotation.address !== null ? detail.quotation.address : ''
            }
            </p>
        </div>

      </div>

      {/* Item Information */}
      {
            detail.items.length !== 0 &&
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
          </tbody>
        </Table>
        
        <div className={styles.print_total_amt_main_div}>
        <p className={styles.print_total_amt}>
        SUBTOTAL :<span>{get_total_fun()}</span>
        </p>

        <p className={styles.print_total_amt}>
        GST @ 18% :<span>{get_gst_fun()}</span>
        </p>

        <p className={styles.print_grand_total_amt}>
        GRAND TOTAL (Rs) :<span>{get_grand_total()}</span>
        </p>
        </div>
      </>
        }
        
        {/* Terms & Condition */}
        <div className={styles.print_terms_condition_div}>
        <p className={styles.print_term_title}>
        Terms & Conditions
        </p>
        <ul className={styles.print_terms_ul}>
            <li>
            Payment Terms: 100% advance
            </li>
        </ul>
        </div>
    </div>
    }

    </>
  )
}

export default PrintQuotation
