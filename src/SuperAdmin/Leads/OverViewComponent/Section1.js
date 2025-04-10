import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/Leads/OverView.module.css'
import { useSelector } from 'react-redux'
import NoDataFound from '../../CommonComponent/NoDataFound'

function Section1() {
    //API
    useEffect(()=>{
        getStats_fun()
    },[])
   
    //Reg id
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const auth_token = useSelector((state)=> state.crm_authData.token)
    const [card_data,setCard_data] = useState({})

    const getStats_fun = async() =>
    {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/dashboard/summary/${reg_id}`,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token' : auth_token
            }
        })

        const res_data = await response.json()
        //console.log('res_data:',res_data)
        if(res_data.status === '1')
        {
            setCard_data(res_data.data)
        }
        else
        {
            setCard_data({})
        }
    }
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
           `₹ ${card_data.pitched.amount}` :''
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#1992BC05'}}>
           Total : {
           card_data.pitched.count !== 'undefined' && card_data.pitched.count !== null ?
           card_data.pitched.count :''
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
           `₹ ${card_data.closed.amount}` :''
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#0DB22B05'}}>
           Total : {
           card_data.closed.count !== 'undefined' && card_data.closed.count !== null ?
           card_data.closed.count :''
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
           `₹ ${card_data.expected.amount}` :''
           }
           </p> 
           </div>
 
           <p className={styles.card_total_amt} style={{backgroundColor: '#FF8F0D05'}}>
           Total : {
           card_data.expected.count !== 'undefined' && card_data.expected.count !== null ?
           card_data.expected.count :''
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
