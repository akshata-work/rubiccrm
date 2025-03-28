import React from 'react'

//Css
import styles from '../styles/CommonComponent/NoDataFound.module.css'

function NoDataFound() {
  return (
    <div className={styles.nodata_found_main_div}>
       <p>
        No Data Found
       </p>
    </div>
  )
}

export default NoDataFound
