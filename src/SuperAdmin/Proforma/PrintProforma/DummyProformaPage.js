import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/PrintLayout/PorformaPrintLayout.module.css'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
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
              <div className={styles.invoice_company_logo_main_div}>
              <img src={logo} alt='logo' className={styles.print_logo}/>
              </div>

              <div>
                <p className={styles.invoice_company_name}>
                  Rubiq Solutions Pvt. Ltd.
                </p>
                <p className={styles.invoice_company_addr}>
                  604 - 606, 6th Floor, Dempo Tower <br></br>
                  EDC Complex, Patto Plaza <br></br>
                  Panjim 403001 Goa India <br></br>
                  CIN : U72900GA2010PTC006463 <br></br>
                  GSTIN : 30AAECR9843B1ZN <br></br>
                  PAN : AAECR9843B <br></br>
                  UPI ID : rubiqsolutions9@hdfcbank <br></br>
                </p>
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
            </div>
            <div className={styles.invoice_date_other_info_div}>
              <div className={styles.invoice_date_other_title_info_div}>
                <p className={styles.invoice_date_other_info_title}>
                  #
                </p>
                 <p className={styles.invoice_date_other_info}>
                  : ST-041
                </p>
              </div>
            </div>
            </div>
            {/* End of Date and info */}
         </div>
      </div>
      </>
  )
}

export default DummyProformaPage
