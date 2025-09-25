import React from 'react'
//Css
import styles from '../styles/CommonComponent/ProgressBar.module.css'
import { ProgressBar } from 'react-bootstrap'

function ProgressBarComp({name,percentage}) {
  return (
    <>
      <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${percentage}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                {name}
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    {percentage}%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={percentage} className='progress_bar'/>
            </div>
    </>
  )
}

export default ProgressBarComp
