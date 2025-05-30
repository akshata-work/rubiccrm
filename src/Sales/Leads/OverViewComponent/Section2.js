import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/Leads/OverView.module.css'

//Icons
import { GoDotFill } from "react-icons/go";
import { format  } from 'date-fns';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import useGetServices from '../../../CustomHooks/useGetServices';

function Section2({arr,sec2_data}) {
     // Table
     const [overviewData,setOverviewData] = useState([])
     const [over_table_name,setOver_table_name] = useState([])
 
    
    //GetType
    const getTypeFun = (id) =>
    {
        if(over_table_name.length !== 0)
        {
            const result = over_table_name.filter((val)=>val.id === parseInt(id))
            if(result.length !== 0)
                {
                    return result[0].name
                }
                else
                {
                    return ''
                } 
        }
    }
     
     
     //On Hover to display the data
     const [hoverData,setHoverData] = useState({ row: null, col: null, data: null })
     const service_arr = useGetServices()
    const get_service_name = (id) =>
    {
        if(service_arr.length !== 0)
        {
            const result = service_arr.filter((val)=>val.id === id)
            if(result.length !== 0)
            {
                return result[0].service_code
            }
            else
            {
                return ''
            }
        }
    }
   
        useEffect(()=>
         {
             //Call the API in CommonFunction and store it in variable
             const apiData = sec2_data
             //console.log('api_overview:',apiData)
             
             if(apiData.length !== 0 && service_arr.length !== 0)
             {
                //extracting the service name
             const type_data = apiData.map((val)=> val.info.map((val_info)=> parseInt(val_info.type)))
             // Flatten the array and get unique values
             const type_data_final = [...new Set(type_data.flat())];
             //console.log('type_data_final:',type_data_final)
             
             const type_data_arr = type_data_final.map((val)=>({
                id: val,
                name: get_service_name(val)
             }))

             //console.log('type_data_arr:',type_data_arr)
             setOver_table_name(type_data_arr)
             if(arr.length !== 0) //OnFilter
             {
                 const filteredData = apiData.filter((item) =>
                     item.info.some((infoItem) => arr.includes(infoItem.tag))
                 );
                 setOverviewData(filteredData);
             }
             else
             {
               setOverviewData(apiData) //On Load
             }
            }
            else
            {
                setOverviewData([])
            }
         },[arr,sec2_data,service_arr])
  return (
    <>
      <>
      <div className={styles.overview_type_main_div}>
        {/* Pitched */}
       <div className={styles.overview_type_div} style={{color: '#1992BC'}}>
        <GoDotFill/> Pitched
       </div>

       {/* Expected */}
       <div className={styles.overview_type_div} style={{color: '#FF8F0D'}}>
        <GoDotFill/> Expected
       </div>

       {/* Closed */}
       <div className={styles.overview_type_div} style={{color: '#0DB22B'}}>
        <GoDotFill/> Closed
       </div>
      </div>

      {/* Information */}
      {
        overviewData.length !== 0 ?
      <div className={styles.overview_main_info_tbl_div}>
        {/* column name div */}
        <div className={styles.overview_tbl_title_info__div}
             style={{gridTemplateColumns: `repeat(${over_table_name.length + 1}, 1fr)`}}>
            <div className={styles.overview_client_title_div}>
                Client
            </div>
             
             {
                over_table_name.map((val,index)=> {
                    return  <div className={styles.overview_title_div} key={index}>
                    {val.name}
                    </div>
                })
             }
           
        </div>

        {/* Column Content Div */}
        {
            overviewData.map((val,rowindex) => {
                return <div className={styles.overview_tbl_title_info__div} 
                style={{gridTemplateColumns: `repeat(${over_table_name.length + 1}, 1fr)`}}
                            key={rowindex}>
                   <div className={styles.overview_client_name_div}
                        style={{
                                 borderBottomLeftRadius: rowindex === overviewData.length - 1 ? "10px" : "0px",
                                 borderBottom: rowindex === overviewData.length - 1 ? "none" : '1px solid #EDEDED80'
                                }}>
                    {val.name !== 'undefined' && val.name !== null ? val.name : '-'}
                   </div>
                    
                    {
                        over_table_name.map((val_col_name,colindex) => {
                            const columnData = val.info.find((item)=> getTypeFun(item.type) === val_col_name.name)
                            //console.log(columnData)
                            //find returns object and once it gets the element it comes out of the loop
                            //No data found than it return undefined
                            return  <div className={styles.overview_title_info_div} key={colindex}
                            style={{
                                borderBottom: rowindex === overviewData.length - 1 ? "none" : '1px solid #EDEDED80'
                               }}
                                    >
                              {
                              columnData &&  
                              <div className={styles.overview_tbl_tag_div}    
                              onMouseEnter={()=>setHoverData({row: rowindex,col: colindex,data: columnData.tag_info})}
                              onMouseLeave={()=>setHoverData({row: null,col: null,data: null})}
                              onTouchStart={()=>setHoverData({row: rowindex,col: colindex,data: columnData.tag_info})}
                              //onTouchEnd={()=>setHoverData({row: null,col: null,data: null})}
                              >
                              <div className={styles.overview_type_div} style={{ color: columnData.color }}>
                                <GoDotFill /> {columnData.tag !== 'undefined' && columnData.tag !== null ? columnData.tag : '-'}
                             </div>

                             {
                                hoverData.row === rowindex &&
                                hoverData.col === colindex &&
                                hoverData.data &&
                                <div className={styles.overview_tbl_hover_data_div}
                                style={{top: rowindex === overviewData.length - 1 ? "-105px" : "15px",
                                    left: colindex === over_table_name.length - 1 ? "-131px" : "0px"
                                        // left: colindex === over_table_name.length - 1 ? "-75px" : "0px"
                                      }}
                                >
                                    <p className={styles.overview_tbl_hover_amt}>
                                     {hoverData.data.amt !== 'undefined' && hoverData.data.amt !== null ? `₹ ${hoverData.data.amt}` : '-'}
                                    </p>

                                    <div className={styles.overview_status_info_div}>
                                      <p className={styles.overview_tbl_hover_status}>
                                      {
                                       hoverData.data.status !== 'undefined' && hoverData.data.status !== null ? 
                                       hoverData.data.status : ''
                                       }
                                      </p>

                                      <p className={styles.overview_tbl_hover_date}>
                                        {
                                           hoverData.data.date !== 'undefined' &&  hoverData.data.date !== null && hoverData.data.date !== '' ?
                                           format(new Date(hoverData.data.date),'dd MMMM yyyy') : '-'
                                        }
                                      </p>
                                    </div>
                                </div>
                             }
                             </div>
                            
                            }
                            </div>
                        })
                    }
                  
                </div>
            })
        }
      </div>
      :
      <NoDataFound/>
      }
      </>
    </>
  )
}

export default Section2
