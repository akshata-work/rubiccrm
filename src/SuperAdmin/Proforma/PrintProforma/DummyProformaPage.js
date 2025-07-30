import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/PrintLayout/PorformaPrintLayout.module.css'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
import stamp from '../../../assets/stamp.png'
import { Table } from 'react-bootstrap'

import {format} from 'date-fns'

function DummyProformaPage() {
  return (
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
                <p className={styles.invoice_date_other_info_title}>
                  #
                </p>
                 <p className={styles.invoice_date_other_info}>
                  : ST-041
                </p>
              </div>

              <div className={styles.invoice_date_other_title_info_div}>
                <p className={styles.invoice_date_other_info_title}>
                  Estimate Date
                </p>
                 <p className={styles.invoice_date_other_info}>
                  : 14/10/2024
                </p>
              </div>

              <div className={styles.invoice_date_other_title_info_div}>
                <p className={styles.invoice_date_other_info_title}>
                  Expiry Date
                </p>
                 <p className={styles.invoice_date_other_info}>
                  : 21/10/2024
                </p>
              </div>
            </div>
            <div className={styles.invoice_date_other_info_div}>
              <div className={styles.invoice_date_other_title_info_div}>
                <p className={styles.invoice_date_other_info_title}>
                  Place Of Supply
                </p>
                 <p className={`${styles.invoice_date_other_info} m-0`}>
                  : Karnataka (29)
                </p>
              </div>
            </div>
            </div>
            {/* End of Date and info */}

            {/* BillTo */}
            <div className={styles.invoice_bill_to_main_div}>
              <div className={styles.invoice_bill_to_title}>
                Bill To
              </div>

              {/* Address */}
              <div className={styles.invoice_bill_addr_main_div}>
                <div className={styles.invoice_bill_addr_company_name}>
                  The Quad Club
                </div>

                <p className={styles.invoice_bill_addr}>
                    No. 13/2 El, Shaddai, Hennur Main Road<br></br>
                    2nd Cross, Beside Assisi Church<br></br>
                    Bengaluru<br></br>
                    Karnataka<br></br>
                    India<br></br>
                    GSTIN 29AATFJ2052N2ZO<br></br>
                </p>
              </div>
            </div>
            {/* End of BillTo */}

            {/* Item & Description */}
            <div>
              <Table className={styles.invoice_item_tbl} responsive>
      <thead>
        <tr>
          <th className={styles.item_des_tbl_sr_col}>#</th>
          <th className={styles.item_des_tbl_item_col}>Item & Description</th>
          <th className={styles.item_des_tbl_hsn_col}>HSN/SAC</th>
          <th className={styles.item_des_tbl_amt_col}>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className='text-center'>1</td>
          <td>
            <p className={styles.item_des_tbl_item}>
              STAAH Max Channel Manager
            </p>
             <p className={styles.item_des_tbl_desc}>
              One Time Setup Charges
            </p>
          </td>
          <td>998319</td>
          <td className='text-end'>6,000.00</td>
        </tr>
        <tr>
          <td className='text-center'>2</td>
          <td>
            <p className={styles.item_des_tbl_item}>
              STAAH Max Channel Manager
            </p>
             <p className={styles.item_des_tbl_desc}>
              One Time Setup Charges
            </p>
          </td>
          <td>998319</td>
          <td className='text-end'>6,000.00</td>
        </tr>
        
        
      </tbody>
    </Table>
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
                Indian Rupee Thirty-One Thousand Eight Hundred Sixty Only
               </p>
               </div>

                <p className={styles.invoice_totat_word_title}>
               Notes
               </p>

               <p className={styles.invoice_totat_word_title}>
               Looking forward for your business.
               </p>
              </div>
              {/* End of Content */}

              {/*Total words in value */}
              <div className={styles.invoice_total_words_amt_main_div}>
                <>
               <div className={styles.invoice_total_amt_title_div}>
                <p className={styles.invoice_total_amt_title}>
                 Sub Total
                </p>

                 <p className={styles.invoice_total_amt}>
                27,000.00
                </p>
               </div>
               <div className={styles.invoice_total_amt_title_div}>
                <p className={styles.invoice_total_amt_title}>
                 IGST18 (18%)
                </p>

                <p className={styles.invoice_total_amt}>
                4,860.00
                </p>
               </div>

               <div className={styles.invoice_total_amt_title_div}>
                <p className={styles.invoice_total_amt_title}>
                 <b>Total</b>
                </p>

                <p className={styles.invoice_total_amt}>
                <b>₹31,860.00</b>
                </p>
               </div>
               </>
               
               <div className={styles.invoice_stamp_main_div}>
                  <img src={stamp} alt='rubiq stamp' className={styles.invoice_stamp_img}/>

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
  )
}

export default DummyProformaPage
