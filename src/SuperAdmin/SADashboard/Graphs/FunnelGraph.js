import React, { useEffect, useState } from 'react'

//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

//Funnel Chart
import D3Funnel from 'd3-funnel';
import { Col, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import NoDataFound from '../../CommonComponent/NoDataFound';

function FunnelGraph({from_date,to_date}) {
  const [data,setData] = useState([])
  useEffect(()=>{
    getGraphData()
  },[from_date,to_date])

  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  // console.log('from_date_funnel:',from_date)
  // console.log('to_date_funnel:',to_date)
  const getGraphData = async() =>
    {
        let apiUrl = `${process.env.REACT_APP_BASE_URL}dashboard/funnel-graph/${reg_id}`;

        if (from_date && to_date) //This handles empty,undefined aand null
          {
          apiUrl += `?from_date=${from_date}&to_date=${to_date}`;
        }
        // console.log('apiUrl_up_funnel:',apiUrl)
        try
        {
            const response = await fetch(apiUrl,{
                method: 'GET',
                headers: {
                    'x-auth-token' : auth_token
                }
            })

            const res_data = await response.json()
            //console.log('res_data_funnel:',res_data)
            if(res_data.status === '1')
            {
              setData(res_data.data)
            }
            else
            {
                setData([])
            }
        }
        catch(error)
        {
            console.error('Api error:'.error)
        }
    }

     //Funnel chart
      useEffect(() => {
        if(data.length !== 0)
        {
          
        const chart = new D3Funnel('#funnel');
        chart.draw(data, {
          chart: {
            curve: { 
              enabled: true, 
              height: 40  // Increases curvature (radius)
            }, 
            width:200,
            height: 200,  // Reduces the overall funnel height
           }, // Straight funnel (no bottleneck)
          block: {
            dynamicHeight: false,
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
      }
      }, [data]);

     //New
    


  return (
    <>
       <div className={`${styles.tbl_graph_div} ${styles.funnel_graph_div}`}>
       <p className={styles.tbl_graph_tiltle}>
       Lead Funnel
       </p>
       {
        data.length !== 0 ?
      <div className={styles.funnel_info_graph_main_div}>
        <div>
        <div id="funnel" className={styles.funnel_graph_main_div}/>
        </div>

        <div className={styles.funnel_data_info_div}>
        <div className={styles.funnel_progress_bar_main_div}>
        {/* Total Lead */}
        {
          data.map((val,index)=>{
            return <div className={styles.funnel_val_div} key={index}>
            <div className='d-flex align-items-center gap-2'>
              <div className={styles.funnel_color_div} 
                   style={{backgroundColor: val.label === 'Lead' ? "#2DCFF5" :
                                            val.label === 'Pitched' ? "#1888AF" :
                                            "#135E78"

                   }}></div>
              <p>
              {val.label ? val.label : ''} :
              </p>
              </div>
              <p>
              {val.amt !== 'undefined' && val.amt !== null ? `₹${val.amt}` : ''}
              </p>
    
            </div>
          })
        }

        </div>
        </div>
      </div>
      :
      <NoDataFound/>
       }
      
    
      </div>
    </>
  )
}

export default FunnelGraph
