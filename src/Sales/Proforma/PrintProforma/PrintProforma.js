import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/PrintLayout/PorformaPrintLayout.module.css'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
import stamp from '../../../assets/stamp.png'
import { Table } from 'react-bootstrap'

import {format} from 'date-fns'
import GetProformaDetailAPI from '../GetProformaDetailAPI'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'

//Convert to amount to words
import { ToWords } from 'to-words';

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
           console.log('res_data_proforma_print:',res_data)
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
    
        useEffect(() => {
            if (detail && Object.keys(detail).length > 0) {
              onReadyToPrint?.(); // callback to trigger print
            }
          }, [detail]);
  
  const get_gst_amt = (subtotal,gst_percentage) =>
  {
    if(gst_percentage && subtotal)
    {
      const amount = parseFloat(subtotal)
      const gst = (amount * parseInt(gst_percentage)) / 100;
      return (gst / 2).toFixed(2); //cgst,sgst is half the total gst amt
    }
   
  }


  const normalizeAddr = (str = "") =>
    String(str)
      .replace(/[，؛;]+/g, ",")            
      .replace(/\s*,\s*(?:,\s*)+/g, ", ")  
      .replace(/\s*,\s*/g, ", ")          
      .replace(/^,|,$/g, "")              
      .trim();

  //Converting amount to words
   const toWords = new ToWords({
    localeCode: 'en-IN',
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
    },
  });

  //Get Total
  const get_total = (total,subtotal,gst_percen) =>
  {
    if(subtotal && gst_percen)
    {
      const gst_amt = get_gst_amt(subtotal,gst_percen)
       const cgst = parseFloat(gst_amt); 
  const sgst = parseFloat(gst_amt);
  // console.log('cgst:',cgst)
  // console.log('sgst:',sgst)
  const total_amt = parseFloat(subtotal) + parseFloat(cgst) + parseFloat(sgst);
      return total_amt.toFixed(2)
    }
    else
    {
      return total
    }
  }
  return (
    <>
      {Object.keys(detail || {}).length > 0 ? (
        <>
          <div className={styles.banner_print_div}></div>

          <div className={styles.invoice_main_div}>
            <div className={styles.invoice_div}>
              {/* Rubiq Info */}
              <div className={styles.invoice_company_info_main_div}>
                <div className='d-flex gap-4'>
                <div className={styles.invoice_company_logo_main_div}>
                  <img src={logo} alt="logo" className={styles.print_logo} />
                  <p>

                  </p>
                </div>

                <div className={styles.invoice_company_addr_main_div}>
                  <p className={styles.invoice_company_name}>
                    Rubiq Solutions Pvt. Ltd.
                  </p>
                  <p className={styles.invoice_company_addr}>
                    604 - 606, 6th Floor, Dempo Tower
                  </p>
                  <p className={styles.invoice_company_addr}>
                    EDC Complex, Patto Plaza
                  </p>
                  <p className={styles.invoice_company_addr}>
                    Panjim 403001 Goa India
                  </p>
                  <p className={styles.invoice_company_addr}>
                    CIN : U72900GA2010PTC006463
                  </p>
                  <p className={styles.invoice_company_addr}>
                    GSTIN : 30AAECR9843B1ZN
                  </p>
                  <p className={styles.invoice_company_addr}>
                    PAN : AAECR9843B
                  </p>
                  <p className={styles.invoice_company_addr}>
                    UPI ID : rubiqsolutions9@hdfcbank <br></br>
                  </p>
                </div>
                </div>

                <div className={styles.invoice_company_proforma_title_main_div}>
                  <p className={styles.invoice_company_proforma_title}>
                    Proforma Invoice
                  </p>
                </div>
              </div>
              {/* Date and info */}
              <div className={styles.invoice_date_other_info_main_div}>
                <div className={styles.invoice_date_other_info_div}>
                  <div className={styles.invoice_date_other_title_info_div}>
                    <p className={styles.invoice_date_other_info_title}>Invoice Number</p>
                    <p className={styles.invoice_date_other_info}>
                      {detail.quotation
                        ? detail.quotation.invoice_number !== "undefined" &&
                          detail.quotation.invoice_number !== null
                          ? `: ${detail.quotation.invoice_number}`
                          : "-"
                        : "-"}
                    </p>
                  </div>

                  <div className={styles.invoice_date_other_title_info_div}>
                    <p className={styles.invoice_date_other_info_title}>
                      Estimate Date
                    </p>
                    <p className={styles.invoice_date_other_info}>
                      {detail.quotation
                        ? detail.quotation.invoice_date
                          ? `: ${format(
                              new Date(detail.quotation.invoice_date),
                              "dd/MM/yyyy"
                            )}`
                          : "-"
                        : "-"}
                    </p>
                  </div>

                  <div className={styles.invoice_date_other_title_info_div}>
                    <p className={styles.invoice_date_other_info_title}>
                      Expiry Date
                    </p>
                    <p className={styles.invoice_date_other_info}>
                      {detail.quotation
                        ? detail.quotation.validity_date
                          ? `: ${format(
                              new Date(detail.quotation.validity_date),
                              "dd/MM/yyyy"
                            )}`
                          : "-"
                        : "-"}
                    </p>
                  </div>
                </div>
                <div className={styles.invoice_date_other_info_div}>
                  <div className={styles.invoice_date_other_title_info_div}>
                    <p className={styles.invoice_date_other_info_title}>
                      Place Of Supply
                    </p>
                    <p className={`${styles.invoice_date_other_info} m-0`}>: Goa</p>
                  </div>
                </div>
              </div>
              {/* End of Date and info */}

              {/* BillTo */}
              <div className={styles.invoice_bill_to_main_div}>
                <div className={styles.invoice_bill_to_title}>Bill To</div>

                {/* Address */}
                <div className={styles.invoice_bill_addr_main_div}>
                  <div className={styles.invoice_bill_addr_company_name}>
                  {detail.quotation
      ? detail.quotation.client?.company_name ||
        (detail.quotation.client_name !== "undefined" &&
         detail.quotation.client_name !== null
          ? detail.quotation.client_name
          : "-")
      : "-"}
                  </div>

                  <p className={styles.invoice_bill_addr}>
                    {/* No. 13/2 El, Shaddai, Hennur Main Road<br></br>
                    2nd Cross, Beside Assisi Church<br></br>
                    Bengaluru<br></br>
                    Karnataka<br></br>
                    India<br></br> */}
                  {detail.quotation
      ? detail.quotation.address !== "undefined" &&
        detail.quotation.address !== null
        ? normalizeAddr(detail.quotation.address)
        : "-"
      : "-"}
                    {/* GSTIN 29AATFJ2052N2ZO<br></br> */}
                  </p>

                                   {/* GST No (only if includes_gst is true) */}
  {detail.quotation?.includes_gst &&
    detail.quotation.client?.gst_no && (
      <p className={styles.invoice_bill_addr}>
        GST No: {detail.quotation.client.gst_no}
      </p>
    )}
                </div>
              </div>
              {/* End of BillTo */}

              {/* Item & Description */}
              <div>
                {detail.items && detail.items.length !== 0 && (
                  <Table className={styles.invoice_item_tbl} responsive>
                    <thead>
                      <tr>
                        <th className={styles.item_des_tbl_sr_col}>#</th>
                        <th className={styles.item_des_tbl_item_col}>
                          Item & Description
                        </th>
                        <th className={styles.item_des_tbl_hsn_col}>HSN/SAC</th>
                        <th className={styles.item_des_tbl_hsn_col}>Qty</th>
                        <th className={styles.item_des_tbl_hsn_col}>Rate</th>
                        <th className={styles.item_des_tbl_amt_col}>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {detail.items.map((val, index) => {
                        return (
                          <tr key={index}>
                            <td className="text-center">{index + 1}</td>
                            <td>
                              <p className={styles.item_des_tbl_item}>
                                {val.item_name ? <div style={{ whiteSpace: 'pre-line' }}>
    {val.item_name}
  </div>
                                  : "-"}
                              </p>
                              {/* <p className={styles.item_des_tbl_desc}>
                          One Time Setup Charges
                        </p> */}
                            </td>
                            <td></td>
                            <td className="text-end">
                              {val.quantity ? val.quantity
                                : "-"}
                            </td>
                            <td className="text-end">
                              {val.rate ? val.rate
                                : "-"}
                            </td>
                            <td className="text-end">
                              {val.amount ? val.amount
                                : "-"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                )}
              </div>
              {/* End of Item & Description */}

              {/* Total amount and content */}
              <div className={styles.invoice_total_words_number_main_div}>
                {/* Content */}
                <div className={styles.invoice_total_words_main_div}>
                  <div>
                    <p className={styles.invoice_totat_word_title}>
                      Total In Words
                    </p>
                    <p className={styles.invoice_total_word_amt}>
                      {detail.quotation
                            ? detail.quotation.total ? 
                            `Indian Rupee ${toWords.convert(get_total(detail.quotation.total,detail.quotation.sub_total,detail.quotation.gst_percentage))}`
                              : "-"
                            : "-"}
                    </p>
                  </div>

                 <div>
                   <p className={styles.invoice_totat_word_title}>Notes</p>

                  <p className={styles.invoice_totat_word_title}>
                    {detail.quotation
                      ? detail.quotation.note ? detail.quotation.note
                        : "-"
                      : "-"}
                  </p>
                 </div>

                 <div>
                    <p className={styles.invoice_total_bank_details_title}>
                      HDFC Bank Account Details
                    </p>
                    <p className={styles.invoice_totat_word_title}>
                     Current Account : 50200006037531 <br></br>
                     Account Name : Rubiq Solutions Pvt Ltd <br></br>
                     Bank Name : HDFC Bank <br></br>
                     Branch : Patto, Panjim - Goa <br></br>
                     IFSC No : HDFC0001213 <br></br>
                     Swift Code : HDFCINBBXXX <br></br>
                    </p>
                  </div>
                </div>
                {/* End of Content */}

                {/*Total words in value */}
                <div className={styles.invoice_total_words_amt_main_div}>
                  <>
                  {(detail.quotation && detail.quotation.discount) && (
                    <div className={styles.invoice_total_amt_title_div}>
                      <p className={styles.invoice_total_amt_title}>
                        Discount
                        {detail.quotation
                          ? detail.quotation.discount ? `(${detail.quotation.discount}%)`
                            : "-"
                          : "-"}
                      </p>

                      <p className={styles.invoice_total_amt}>
                        {detail.quotation
                          ? detail.quotation.discount_amt ? detail.quotation.discount_amt
                            : "-"
                          : "-"}
                      </p>
                    </div>
                  )}
                    <div className={styles.invoice_total_amt_title_div}>
                      <p className={styles.invoice_total_amt_title}>
                        Sub Total
                      </p>

                      <p className={styles.invoice_total_amt}>
                        {detail.quotation
                          ? detail.quotation.sub_total !== "undefined" &&
                            detail.quotation.sub_total !== null
                            ? detail.quotation.sub_total
                            : "-"
                          : "-"}
                      </p>
                    </div>
                    {
                      (detail.quotation && detail.quotation.gst_percentage) &&
                    <div className={styles.invoice_total_amt_title_div}>
                      <p className={styles.invoice_total_amt_title}>
                        CGST
                        {detail.quotation
                          ? detail.quotation.gst_percentage !== "undefined" &&
                            detail.quotation.gst_percentage !== null
                            ? `(${parseInt(detail.quotation.gst_percentage)/2}%)`
                            : ""
                          : ""}
                      </p>

                      <p className={styles.invoice_total_amt}>
                        {detail.quotation
                          ? detail.quotation.gst_percentage !== "undefined" &&
                            detail.quotation.gst_percentage !== null
                            ? get_gst_amt(detail.quotation.sub_total,
                                      detail.quotation.gst_percentage)
                              : '-'
                          : "-"}
                      </p>
                    </div>
                    }
                    
                    {
                      (detail.quotation && detail.quotation.gst_percentage) &&
                    <div className={styles.invoice_total_amt_title_div}>
                      <p className={styles.invoice_total_amt_title}>
                        SGST
                        {detail.quotation
                          ? detail.quotation.gst_percentage ? `(${parseInt(detail.quotation.gst_percentage)/2}%)`
                            : ""
                          : ""}
                      </p>

                      <p className={styles.invoice_total_amt}>
                        {detail.quotation
                          ? detail.quotation.gst_percentage ? get_gst_amt(detail.quotation.sub_total,
                                      detail.quotation.gst_percentage)
                              : '-'
                          : "-"}
                      </p>
                    </div>
                    }

                    <div className={styles.invoice_total_amt_title_div}>
                      <p className={styles.invoice_total_amt_title}>
                        <b>Total</b>
                      </p>

                      <p className={styles.invoice_total_amt}>
                        <b>
                          {detail.quotation
                            ? detail.quotation.total ? 
                            `₹${get_total(detail.quotation.total,detail.quotation.sub_total,detail.quotation.gst_percentage)}`
                              : "-"
                            : "-"}
                        </b>
                      </p>
                    </div>
                  </>

                  <div className={styles.invoice_stamp_main_div}>
                    <img
                      src={stamp}
                      alt="rubiq stamp"
                      className={styles.invoice_stamp_img}
                    />

                    <p className={styles.invoice_stamp_authr_text}>
                      Authorized Signature
                    </p>
                  </div>
                </div>
                {/* End of Total word in value */}
              </div>
              {/* End of Total amount and content */}
            </div>
          </div>
        </>
      ) : (
        <NoDataFound />
      )}
      {/* {console.log(clientData.company_name)} */}
    </>
  );
}

export default PrintProforma
