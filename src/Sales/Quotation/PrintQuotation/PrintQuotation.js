import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/PrintLayout/PrintLayout.module.css'
import GetQuotationAPI from '../GetQuotationAPI'
import { useSelector } from 'react-redux'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'

import {format} from 'date-fns'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'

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
       //console.log('res_data_print:',res_data)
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

  //Get Gst amount
  const gst_amt = (sub_total,gst_per) =>
  {
    if(sub_total && gst_per)
    {
    const gst_total = (parseFloat(sub_total) * parseInt(gst_per))/100
    return gst_total.toFixed(2)
    }
  }
  return (
    <>
      {Object.keys(detail).length > 0 ? (
        <div className={styles.print_layout_main_div}>
          {/* Company details */}
          <div className="d-flex justify-content-between">
            <div>
              <img src={logo} alt="logo" className={styles.print_logo} />

              <p className={styles.print_addr}>
                Rubiq Solutions Pvt. Ltd.
                <br />
                Office No. 604,605 & 606,
                <br />
                6th Floor, Dempo Tower, EDC Complex, Patto Plaza,
                <br />
                Panjim, Goa. PIN - 403001
              </p>
            </div>

            <div>
              <p className={styles.print_data_title}>
                Quotation No.:{" "}
                <span>
                  {detail.quotation
                    ? detail.quotation.quotation_number !== "undefined" &&
                      detail.quotation.quotation_number !== null
                      ? detail.quotation.quotation_number
                      : "-"
                    : "-"}
                </span>
              </p>

              <p className={styles.print_data_title}>
                Dated:{" "}
                <span>
                  {detail.quotation
                    ? detail.quotation.quotation_date
                      ? format(
                          new Date(detail.quotation.quotation_date),
                          "MM-dd-yyyy"
                        )
                      : "-"
                    : "-"}
                </span>
              </p>

              <p className={styles.print_data_title}>
                Valid Upto:{" "}
                <span>
                  {detail.quotation
                    ? detail.quotation.validity_date
                      ? format(
                          new Date(detail.quotation.validity_date),
                          "MM-dd-yyyy"
                        )
                      : "-"
                    : "-"}
                </span>
              </p>

              <p className={`${styles.print_data_title} mt-3`}>To:</p>

              <p className={styles.print_addr}>
                {detail.quotation
                  ? detail.quotation.client_name !== "undefined" &&
                    detail.quotation.client_name !== null
                    ? detail.quotation.client_name
                    : "-"
                  : "-"}
                ,
                {detail.quotation
                  ? detail.quotation.address !== "undefined" &&
                    detail.quotation.address !== null
                    ? detail.quotation.address
                    : "-"
                  : "-"}
              </p>
            </div>
          </div>

          {/* Item Information */}
          {detail.items && detail.items.length !== 0 && (
            <>
              <Table className={styles.print_tbl}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Item</th>

                    <th className="text-end">Quantity</th>

                    <th className="text-end">Rate</th>

                    <th className="text-end">Amount(Rs)</th>
                  </tr>
                </thead>
                <tbody>
                  {detail.items.map((val, index) => {
                    return (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>
                          {val.item_name ? 
                          <div style={{ whiteSpace: 'pre-line' }}>
                           {val.item_name}
                          </div>
                            : "-"}
                        </td>
                        <td className="text-end">
                          {val.quantity !== "undefined" && val.quantity !== null
                            ? val.quantity
                            : "-"}
                        </td>
                        <td className="text-end">
                          {val.rate !== "undefined" && val.rate !== null
                            ? val.rate
                            : "-"}
                        </td>
                        <td className="text-end">
                          {val.amount !== "undefined" && val.amount !== null
                            ? val.amount
                            : "-"}
                        </td>
                      </tr>
                    );
                  })}
                  
                  {detail.quotation.discount && (
                    <tr>
                      <td colSpan={4} className={styles.sub_gst_total_td}>
                        Discount {detail.quotation
                          ? detail.quotation.discount ? `${detail.quotation.discount}%`
                            : ""
                          : ""}
                        :
                      </td>
                      <td className="text-end border-0">
                        {detail.quotation
                          ? detail.quotation.discount_amt ? detail.quotation.discount_amt
                            : "-"
                          : "-"}
                      </td>
                    </tr>
                  )}

                  <tr>
                    <td colSpan={4} className={styles.sub_gst_total_td}>
                      Subtotal :
                    </td>
                    <td className="text-end border-0">
                      {detail.quotation
                        ? detail.quotation.sub_total !== "undefined" &&
                          detail.quotation.sub_total !== null
                          ? `₹${detail.quotation.sub_total}`
                          : "-"
                        : "-"}
                    </td>
                  </tr>
                  {detail.quotation.includes_gst === true && (
                    <tr>
                      <td colSpan={4} className={styles.sub_gst_total_td}>
                        GST @ {detail.quotation
                          ? detail.quotation.gst_percentage !== "undefined" &&
                            detail.quotation.gst_percentage !== null
                            ? `${detail.quotation.gst_percentage}%`
                            : ""
                          : ""}
                        :
                      </td>
                      <td className="text-end border-0">
                        {detail.quotation
                          ? detail.quotation.gst_percentage !== "undefined" &&
                            detail.quotation.gst_percentage !== null
                            ? gst_amt(detail.quotation.sub_total,
                                      detail.quotation.gst_percentage)
                            : "-"
                          : "-"}
                      </td>
                    </tr>
                  )}

                  <tr>
                    <td
                      colSpan={4}
                      className={`${styles.sub_gst_total_td} ${styles.print_grand_total_amt}`}
                    >
                      GRAND TOTAL (Rs) :
                    </td>
                    <td
                      className={`${styles.print_grand_total_amt} text-end border-0`}
                    >
                      {detail.quotation
                        ? detail.quotation.total !== "undefined" &&
                          detail.quotation.total !== null
                          ? `₹${detail.quotation.total}`
                          : "-"
                        : "-"}
                    </td>
                  </tr>
                </tbody>
              </Table>
            </>
          )}

          {/* Terms & Condition */}
          <div className={styles.print_terms_condition_div}>
            <p className={styles.print_term_title}>Terms & Conditions</p>
            <ul className={styles.print_terms_ul}>
              <li>
               {detail.quotation
                  ? detail.quotation.terms ? 
                  <div style={{ whiteSpace: 'pre-line' }}>
                  {detail.quotation.terms}
                  </div>
                    : "-"
                  : "-"}
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <NoDataFound />
      )}
    </>
  );
}

export default PrintQuotation
