import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/Leads/OverView.module.css'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'

function Section1({card_data}) {
  
  return (
    <>
    {
        Object.keys(card_data).length > 0 ?
        <>

         {/* Card */}
         <div className={styles.card_main_div}>
         {/* Pitched */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
           <p className={styles.card_title}>
           Pitched
           </p> 
 
           <p className={styles.card_amt}>
           {
           card_data.pitched.amount !== 'undefined' && card_data.pitched.amount !== null ?
           `₹ ${card_data.pitched.amount}` :'-'
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#1992BC05'}}>
           Total : {
           card_data.pitched.count !== 'undefined' && card_data.pitched.count !== null ?
           card_data.pitched.count :'-'
           } Pitched
           </p> 
         </div>
 
         {/* Closed */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
           <p className={styles.card_title}>
           Closed
           </p> 
 
           <p className={styles.card_amt}>
           {
           card_data.closed.amount !== 'undefined' && card_data.closed.amount !== null ?
           `₹ ${card_data.closed.amount}` :'-'
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#0DB22B05'}}>
           Total : {
           card_data.closed.count !== 'undefined' && card_data.closed.count !== null ?
           card_data.closed.count :'-'
           } Closed
           </p> 
         </div>
 
         {/* Expected */}
         <div className={styles.card_div}>
         <div className={styles.card_title_amt_div}>
           <p className={styles.card_title}>
           Expected
           </p> 
 
           <p className={styles.card_amt}>
           {
           card_data.expected.amount !== 'undefined' && card_data.expected.amount !== null ?
           `₹ ${card_data.expected.amount}` :'-'
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#FF8F0D05'}}>
           Total : {
           card_data.expected.count !== 'undefined' && card_data.expected.count !== null ?
           card_data.expected.count :'-'
           } Expected
           </p> 
         </div>
       </div>
       {/* End of Card */}
        </>
        :
        <NoDataFound/>
    }
       
    </>
  )
}

export default Section1
