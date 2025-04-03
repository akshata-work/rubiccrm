import React, { useEffect } from 'react'

//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

//Funnel Chart
import D3Funnel from 'd3-funnel';
import { Col, Row } from 'react-bootstrap';

function FunnelGraph() {
     //Funnel chart
      useEffect(() => {
        const chart = new D3Funnel('#funnel');
        chart.draw([
          ['Lead', 80],
          ['Pitched', 20],
          ['Converted', 10],
        ], {
          chart: {
            curve: { 
              enabled: true, 
              height: 40  // Increases curvature (radius)
            }, 
            width:200,
            height: 200,  // Reduces the overall funnel height
           }, // Straight funnel (no bottleneck)
          block: {
            dynamicHeight: true,
            fill: {
              type: 'solid', // Options: 'solid', 'gradient'
              scale: ['#2DCFF5','#1888AF','#135E78'] // Custom Colors
            },
          },
          tooltip: {
            enabled: true, // Enables the default tooltip
            
        },
          funnel: { neckHeight: 0, neckWidth: 1 }, // Removes the bottleneck
          label: {
            enabled: false  // Hides the text inside the funnel
          }
        });
      }, []);

     //New
    


  return (
    <>
       <div className={`${styles.tbl_graph_div} ${styles.funnel_graph_div}`}>
       <p className={styles.tbl_graph_tiltle}>
       Lead Funnel
       </p>
      <div className={styles.funnel_info_graph_main_div}>
        <div>
        <div id="funnel" className={styles.funnel_graph_main_div}/>
        </div>

        <div className={styles.funnel_data_info_div}>
        <div className={styles.funnel_progress_bar_main_div}>
        {/* Total Lead */}
        <div className={styles.funnel_val_div}>
        <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#2DCFF5"}}></div>
          <p>
          Lead :
          </p>
          </div>
          <p>
          84%
          </p>

        </div>

         {/* Total Pitched */}
         <div className={styles.funnel_val_div}>
          <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#1888AF"}}></div>
          
          <p>
          Pitched :
          </p>
          </div>
          <p>
          20%
          </p>
          

        </div>

         {/* Converted */}
         <div className={styles.funnel_val_div}>
         <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#135E78"}}></div>
         
          <p>
          Converted :
          </p>
          </div>
          <p>
          10%
          </p>

        </div>

        </div>
        </div>
      </div>
      
    
      </div>
    </>
  )
}

export default FunnelGraph
