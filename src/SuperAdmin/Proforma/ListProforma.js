import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import Loader from '../../CommonComponents/Loader';
import { useReactToPrint } from 'react-to-print';
import PrintProforma from './PrintProforma/PrintProforma';
import { format } from 'date-fns';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import UpdatePaymetStatus from './UpdatePaymetStatus';
import MessageToast from '../CommonComponent/MessageToast';
import { QuotationPaymentStatus } from '../../CommonData/QuotationPaymentStatus';

function ListProforma() {
     const [data,setData] = useState([])
     const [update_pay_status,setUpdate_pay_status] = useState(false)
        const [originalData,setOriginalData] = useState([])
    
        useEffect(()=>{
            //API
            getQuotation_list()
           
        },[update_pay_status])
        
        //Token
         //Token
            const auth_token = useSelector((state)=>state.crm_authData.token) 
            const [loading,setLoading] = useState(false)
            const getQuotation_list = async () =>
            {
              try
              {
               const response = await fetch(`${process.env.REACT_APP_BASE_URL}proforma/list`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token' : auth_token
                }
               })
        
               const res_data = await response.json()
               //console.log('res_data_list:',res_data)
               if(res_data.status === '1')
               {
                const data = res_data.data.map((val)=>({
                  ...val,
                  validity_date_format: val.validity_date ? format(new Date(val.validity_date),'dd-MM-yyyy') : '',
                 }))
                setData(data)
                setOriginalData(data)
                setLoading(true)
               }
               else
               {
                setData([])
                setOriginalData([])
               }
              }
              catch(error)
              {
                console.log('Api error:',error)
              }
            }
       
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
        setData(sortedData);
        };
    
        const navigate = useNavigate()
    
        // Detail page
        const detail_fun = (id) =>
        {
          navigate('/proforma-details',{
            state: {
                proforma_id: id
            }
          })
        }
    
         //Search bar
            const [search_val,setSearch_val] = useState('')
        
            const onHandle_fun = (e) =>
            {
                setSearch_val(e.target.value)
    
                if(e.target.value !== '')
                {
                    const filtered_data = originalData.filter((val)=>
                      val.invoice_number?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                     val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.validity_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.total?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.payment_status?.toLowerCase().includes(e.target.value.toLowerCase())
                    )
                    setData(filtered_data)
                }
                else
                {
                    setData(originalData)
                }
    
            }
    
 //Download PDF
   const [download_id,setDownLoad_id] = useState()
   const [shouldPrint, setShouldPrint] = useState(false);
   const [download_trigger, setDownload_trigger] = useState(0); // a counter
   const contentRef = useRef(null)
   const print_pdf = useReactToPrint({
    contentRef: contentRef,
    documentTitle: 'Proforma Details'
   })
   const download_pdf = (id) =>
   {
    setDownLoad_id(id);
    setDownload_trigger(prev => prev + 1);  // this always changes so that getDetails in Print is getting hit and the print opens for same id
    setShouldPrint(true); // trigger print once data is ready
   }

   const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

   // Client detail page
   // Detail page
          const client_detail_fun = (id) =>
          {
             navigate('/cilent-details',{
                state:{
                    client_id: id
                }
             })
          }

  //Edit
        const edit_fun = (id) =>
        {
          //console.log('detail_id:',proformaId)
            navigate('/edit-proforma',{
                state: {
                  edit_id_val: id
                }
              })
        }

        //Update Payment Status
            const [proforma_id,setProforma_id] = useState()
             //Toast
                  const [toast_show,setToast_show] = useState(false)
                  const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
                  const [color,setColor] = useState('')
            const update_pay_status_fun = (id) =>
            {
                setUpdate_pay_status(true)
                setProforma_id(id)
            }
   //Status
              const status_arr = QuotationPaymentStatus
              const get_status_fun = (id) =>
              {
                if(status_arr.length !== 0)
                {
                  const result = status_arr.filter((val)=>val.value === id)
                  if(result.length !== 0)
                  {
                    return result[0].name
                  }
                }
              }
  return (
    <>
    {
        loading ?
        <>
      {/* Top Bar */}
      <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={styles.topbar_search_list}>
         <InputGroup className={styles.top_search_bar}>
        <InputGroup.Text>
        <IoSearch style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
         name='search_val'
         value={search_val}
         onChange={(e)=>onHandle_fun(e)}
         onKeyDown={(e)=>onkey_down(e)}
         style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Proforma"
          />
      </InputGroup>


         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            
            {/* Create */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/create-proforma')}>
                Create
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            data.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Invoice No. <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('invoice_number')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('invoice_number')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Company Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Validity Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('validity_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('validity_date_format')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('total')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('total')}/>
                                </div>
                        </div>
                    </th>

                   
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Payment Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('payment_status')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('payment_status')}/>
                                </div>
                        </div>
                    </th>
                    
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {data.map((val,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                         <td>
                         <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={() => detail_fun(val.id)}>
                        {val.invoice_number !== 'undefined' && val.invoice_number !== null ? val.invoice_number : '-'}
                        </div>
                        </td>
                        <td>
                           <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={() => client_detail_fun(val.client_id)}>
                            {val.client.company_name !== 'undefined' && val.client.company_name !== null ? val.client.company_name : '-'}
                        </div>
                        </td>
                        <td>
                           <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={() => client_detail_fun(val.client_id)}>
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                        </div>
                        </td>

                        <td>
                        {
                        val.validity_date_format ? 
                        <div
                        className={styles.list_status_div}
                        style={GetDate7or15DaysDiff(val.validity_date)}
                    >
                         {val.validity_date_format}
                    </div> 
                    : '-'}
                            
                        </td>

                        <td>
                        {val.total !== 'undefined' && val.total !== null ? `₹ ${val.total}` : '-'}
                        </td>
                        
                        <td>
                        {val.payment_status !== 'undefined' && val.payment_status !== null ? get_status_fun(val.payment_status) : '-'}
                            
                        </td>
                       
                        <td>
                        <Dropdown>
      <Dropdown.Toggle className={styles.list_drp}>
      Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=> edit_fun(val.id)}>Edit Proforma</Dropdown.Item>
        <Dropdown.Item onClick={()=> download_pdf(val.id)}>Download</Dropdown.Item>
        <Dropdown.Item onClick={()=>update_pay_status_fun(val.id)}>Update Payment Status</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </td>
                    </tr>
                ))}
            </tbody>
    </Table>
    :
    <NoDataFound/>
        }
      </div>
      {/* End of List */}

      {/* Print */}
      {
        download_id &&
        <div className={styles.print_content} ref={contentRef}>
          <PrintProforma download_id={download_id}
                          trigger={download_trigger}
                          onReadyToPrint={() => {
                            if (shouldPrint) {
                              setShouldPrint(false); // reset
                              print_pdf(); // now safe to print
                            }
                          }}
                          />
        </div>
      }

      {/* Moadal */}
        {
        update_pay_status &&
        <UpdatePaymetStatus
        show={update_pay_status}
        onHide={()=>setUpdate_pay_status(false)}
        proformaId={proforma_id}
        setToast_show={setToast_show}
        setApi_del_msg={setApi_del_ter_msg}
        setColor={setColor}/>
      }

       {
            toast_show &&
          <MessageToast
            show={toast_show}
            setShow={setToast_show}
            api_msg={api_del_ter_msg}
          color={color}/>
          }
        </>
        :
        <Loader/>
    }
    </>
  )
}

export default ListProforma
