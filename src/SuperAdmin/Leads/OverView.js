import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../styles/Leads/OverView.module.css'
import Form from 'react-bootstrap/Form';
import { PiSlidersHorizontal } from "react-icons/pi";
import { GoDotFill } from "react-icons/go";
import { format } from 'date-fns';

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

//Icons
import { FaCalendarAlt } from 'react-icons/fa';

function OverView() {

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

   //Filter Option
   const filter_option_ref = useRef(null)
   const filter_btn_div_ref = useRef(null)
   const [filter_drp,setFilter_drp] = useState(false);

   const show_filter_option = () =>
   { 
    filter_option_ref.current.classList.toggle(styles.tbl_filter_content_display)
    setFilter_drp(!filter_drp)
   }
   
   //Closing the filter drp when clicked outside the div
   const handleClickOutside = (event) => 
    {
        if(filter_option_ref.current && !filter_option_ref.current.contains(event.target) &&
        filter_btn_div_ref.current && !filter_btn_div_ref.current.contains(event.target))
           {
            filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
           }
    }
  
    useEffect(()=>{
      if(filter_drp)
      {
        document.addEventListener('mousedown',handleClickOutside)
      }
      else
      {
        document.removeEventListener('mousedown',handleClickOutside)
      }
    },[filter_drp])
   //End of Closing the filter drp when clicked outside the div
  
   //Onchange filter check box
   const [arr,setArr] = useState([])
   const handle_change = (e) =>
   {
    const {value,checked} = e.target
   
    setArr((prevValues) =>
        checked
          ? [...prevValues, value] // Add value if checked
          : prevValues.filter((item) => item !== value) // Remove value if unchecked
      );

   }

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

    //Date Range
       const [dateRange, setDateRange] = useState({ start: new Date(), end: new Date() });
      
        // Function to handle date selection
        const handleEvent = (event, picker) => {
          setDateRange({
            start: picker.startDate,
            end: picker.endDate
          });
      
          // setDateRange(
          //   `${picker.startDate.format('MM/DD/YYYY')} - ${picker.endDate.format('MM/DD/YYYY')}`
          // );
        };
  return (
    <div className={styles.overview_content_main_div}>
      {/* Top bar */}
      <div className={styles.over_view_top_bar_main_div}>
        {/* Date Filter */}
        <div className={`${styles.over_filter_date_main_div} d-flex gap-3 align-items-center`}>
        <p className={styles.overview_filter_by_name}>
        Filter By :
        </p>

        {/* <Form.Control
          type='date'
          name='date'
          className={styles.overview_search_date}/> */}


      <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
          <div className={styles.overview_date_range_main_div}>
           <Form.Control type="text" className={styles.overview_date} 
                          value={`${format(dateRange.start,'MM/dd/yyyy')} - ${format(dateRange.end,'MM/dd/yyyy')}`}
                         />
          <FaCalendarAlt className={styles.overview_cal_icon}/>

      </div>
          </DateRangePicker>
        </div>
        {/* End of Date Filter */}

        {/* Filter */}
        <div className='tbl_filter_btn_main_div'>
        <button className='tbl_filter_btn'
                onClick={()=> show_filter_option()}
                ref={filter_btn_div_ref}>
         <PiSlidersHorizontal/> Filter
        </button>

        {/* Filter_drp_content */}
        <div className={styles.tbl_filter_content} ref={filter_option_ref}>
          {/* Pitched */}
          <Form.Check 
            type='checkbox'
            label='Pitched'
            className={styles.tbl_filter_check}
            value='Pitched'
            onChange={(e)=>handle_change(e)}/>

          {/* Expected */}
          <Form.Check 
            type='checkbox'
            label='Expected'
            className={styles.tbl_filter_check}
            value='Expected'
            onChange={(e)=>handle_change(e)}/>

           {/* Closed */}
           <Form.Check 
            type='checkbox'
            label='Closed'
            className={styles.tbl_filter_check}
            value='Closed'
            onChange={(e)=>handle_change(e)}/>
        </div>
        </div>
        {/* End of Filter */}
      </div>

      {/* Card */}
      <div className={styles.card_main_div}>
        {/* Pitched */}
        <div className={styles.card_div}>
        <div className={styles.card_title_amt_div}>
          <p className={styles.card_title}>
          Pitched
          </p> 

          <p className={styles.card_amt}>
          ₹23,480.32
          </p> 
          </div>

          <p className={styles.card_total_amt} style={{backgroundColor: '#1992BC05'}}>
          Total : 08 Pitched
          </p> 
        </div>

        {/* Closed */}
        <div className={styles.card_div}>
        <div className={styles.card_title_amt_div}>
          <p className={styles.card_title}>
          Closed
          </p> 

          <p className={styles.card_amt}>
          ₹20,480.52
          </p> 
          </div>

          <p className={styles.card_total_amt} style={{backgroundColor: '#0DB22B05'}}>
          Total : 23 Closed
          </p> 
        </div>

        {/* Expected */}
        <div className={styles.card_div}>
        <div className={styles.card_title_amt_div}>
          <p className={styles.card_title}>
          Expected
          </p> 

          <p className={styles.card_amt}>
          ₹2,080.92
          </p> 
          </div>

          <p className={styles.card_total_amt} style={{backgroundColor: '#FF8F0D05'}}>
          Total : 03 Expected
          </p> 
        </div>
      </div>
      {/* End of Card */}

      {/* Information */}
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
                        style={{borderBottomLeftRadius: rowindex === overviewData.length - 1 ? "10px" : "0px"}}>
                    {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                   </div>
                    
                    {
                        over_table_name.map((val_col_name,colindex) => {
                            const columnData = val.info.find((item)=> item.type === val_col_name)
                            //console.log(columnData)
                            //find returns object and once it gets the element it comes out of the loop
                            //No data found than it return undefined
                            return  <div className={styles.overview_title_info_div} key={colindex}>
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
                                        left: colindex === over_table_name.length - 1 ? "-75px" : "0px"
                                      }}
                                >
                                    <p className={styles.overview_tbl_hover_amt}>
                                     {hoverData.data.amt !== 'undefined' && hoverData.data.amt !== null ? `₹${hoverData.data.amt}` : ''}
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
      {/* End of Information */}

      {/* {console.log('dateRange:',dateRange)} */}
    </div>
  )
}

export default OverView
