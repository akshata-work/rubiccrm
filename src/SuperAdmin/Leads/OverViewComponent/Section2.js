import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/Leads/OverView.module.css'

//Icons
import { GoDotFill } from "react-icons/go";
import { format  } from 'date-fns';

function Section2({arr}) {
     // Table
     const [overviewData,setOverviewData] = useState([])
     const over_table_name = ['Staah', 'Website', 'Maintance', 'Social Media', 'LinkedIn', 'SEO', 'PM'];
 
     const dummy_data = [
         {
             id: 1,
             name: "Hotel Devedeep",
             info:[
             {
             id: 1,
             type: "Maintance",
             tag: "Closed",
             color:  '#0DB22B',
             tag_info:{
             amt: "10",
             status: "Closed",
             date: "2024-10-21"
             }
             },
             {
             id: 1,
             type: "PM",
             tag: "Closed",
             color:  '#0DB22B',
             tag_info: {
             amt: "100",
             status: "Closed",
             date: "2024-11-21"
             }
             }
             ]
             
         },
         {
             id: 2,
             name: "Ayra Resort",
             info:[
             {
             id: 1,
             type: "Staah",
             tag: "Closed",
             color:  '#0DB22B',
             tag_info: {
             amt: "10",
             status: "Closed",
             date: "2024-10-21"
             }
             },
             {
             id: 1,
             type: "SEO",
             tag: "Expected",
             color:  '#FF8F0D',
             tag_info: {
             amt: "100",
             status: "Expected",
             date: "2024-01-21"
             }
             }
             ]
             
         },
         {
             id: 3,
             name: "SmartLine Goa",
             info:[
             {
             id: 1,
             type: "Social Media",
             tag: "Pitched",
             color:  '#1992BC',
             tag_info: {
             amt: "10",
             status: "Pitched",
             date: "2024-10-21"
             }
             }
             ]
             
         },
         {
             id: 4,
             name: "Jesus Emmaunel - bonny",
             info:[
             {
             id: 1,
             type: "Wedsite",
             tag: "Closed",
             color:  '#0DB22B',
             tag_info: {
             amt: "10",
             status: "Closed",
             date: "2024-10-23"
             }
             }
             ]
             
         },
         {
             id: 5,
             name: "Golden Sands",
             info:[
             {
             id: 1,
             type: "Social Media",
             tag: "Pitched",
             color:  '#1992BC',
             tag_info: {
             amt: "10",
             status: "Pitched",
             date: "2024-10-23"
             }
             }
             ]
             
         },
         {
             id: 6,
             name: "Kalki Resort",
             info:[
             {
             id: 1,
             type: "LinkedIn",
             tag: "Pitched",
             color:  '#1992BC',
             tag_info: {
             amt: "10",
             status: "Pitched",
             date: "2024-10-23"
             }
             }
             ]
             
         },
         {
             id: 7,
             name: "Cloud Resort",
             info:[
             {
             id: 1,
             type: "Website",
             tag: "Closed",
             color:  '#0DB22B',
             tag_info: {
             amt: "10",
             status: "Closed",
             date: "2024-10-20"
             }
             }
             ]
             
         },
     ]
     
     //On Hover to display the data
     const [hoverData,setHoverData] = useState({ row: null, col: null, data: null })


        useEffect(()=>
         {
             //Call the API in CommonFunction and store it in variable
             const apiData = dummy_data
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
         },[arr])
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
        overviewData.length !== 0 &&
      <div className={styles.overview_main_info_tbl_div}>
        {/* column name div */}
        <div className={styles.overview_tbl_title_info__div}>
            <div className={styles.overview_client_title_div}>
                Client
            </div>
             
             {
                over_table_name.map((val,index)=> {
                    return  <div className={styles.overview_title_div} key={index}>
                    {val}
                    </div>
                })
             }
           
        </div>

        {/* Column Content Div */}
        {
            overviewData.map((val,rowindex) => {
                return <div className={styles.overview_tbl_title_info__div} key={rowindex}>
                   <div className={styles.overview_client_name_div}
                        style={{
                                 borderBottomLeftRadius: rowindex === overviewData.length - 1 ? "10px" : "0px",
                                 borderBottom: rowindex === overviewData.length - 1 ? "none" : '1px solid #EDEDED80'
                                }}>
                    {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                   </div>
                    
                    {
                        over_table_name.map((val_col_name,colindex) => {
                            const columnData = val.info.find((item)=> item.type === val_col_name)
                            //console.log(columnData)
                            //find returns object and once it gets the element it comes out of the loop
                            //No data found than it return undefined
                            return  <div className={styles.overview_title_info_div} key={colindex}
                            style={{
                                borderBottom: rowindex === over_table_name.length - 1 ? "none" : '1px solid #EDEDED80'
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
                                <GoDotFill /> {columnData.tag !== 'undefined' && columnData.tag !== null ? columnData.tag : ''}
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
                                     {hoverData.data.amt !== 'undefined' && hoverData.data.amt !== null ? `₹ ${hoverData.data.amt}` : ''}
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
                                           format(new Date(hoverData.data.date),'dd MMMM yyyy') : ''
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
      }
      </>
    </>
  )
}

export default Section2
