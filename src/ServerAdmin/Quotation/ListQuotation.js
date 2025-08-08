import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import CapitalizeFirstLetter from '../../CommonFunctions/CapitalizeFirstLetter';
import { useReactToPrint } from 'react-to-print';
import Loader from '../../CommonComponents/Loader';
import PrintQuotation from './PrintQuotation/PrintQuotation';
import { format } from 'date-fns';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import ExportLayout from './ExportLayout/ExportLayout';
import UpdatePaymetStatus from './UpdatePaymetStatus';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import { QuotationPaymentStatus } from '../../CommonData/QuotationPaymentStatus';

function ListQuotation() {

    const [quotation,setQuotation] = useState([])
    const [originalQuotation,setOriginalQuotation] = useState([])
    const [update_pay_status,setUpdate_pay_status] = useState(false)

    useEffect(()=>{
        //API
        getQuotation_list()
       
    },[update_pay_status])
    
    //Token
    const auth_token = useSelector((state)=>state.crm_authData.token) 
    const [loading,setLoading] = useState(false)
    const getQuotation_list = async () =>
    {
      try
      {
        
       const response = await fetch(`${process.env.REACT_APP_BASE_URL}quotation/list`,{
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'x-auth-token' : auth_token
        }
       })

       const res_data = await response.json()
       //console.log('res_data_quotation:',res_data)
       if(res_data.status === '1')
       {
        const data = res_data.data.map((val)=>({
                                ...val,
            quotation_date_format: val.quotation_date ? format(new Date(val.quotation_date),'dd-MM-yyyy') : '',
            validity_date_format: val.validity_date ? format(new Date(val.validity_date),'dd-MM-yyyy') : '',
        }))
        setQuotation(data)
        setOriginalQuotation(data)
        setLoading(true)
       }
       else
       {
        setQuotation([])
        setOriginalQuotation([])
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
    const sortedQuotation = GetTableSortColumn(quotation,column,sortConfig, setSortConfig)
    setQuotation(sortedQuotation);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
    {
      navigate('/quotation-details',{
        state: {
            quotation_id: id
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
                const filtered_data = originalQuotation.filter((val)=>
                  val.quotation_number?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                 val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.quotation_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.total?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.validity_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.payment_status?.toLowerCase().includes(e.target.value.toLowerCase())
                )
                setQuotation(filtered_data)
            }
            else
            {
                setQuotation(originalQuotation)
            }

        }

   //Download PDF
   const [download_id,setDownLoad_id] = useState()
   const [shouldPrint, setShouldPrint] = useState(false);
   const [download_trigger, setDownload_trigger] = useState(0); // a counter
   const contentRef = useRef(null)
   const print_pdf = useReactToPrint({
    contentRef: contentRef,
    documentTitle: 'Quotation Details'
   })
   const download_pdf = (id) =>
   {
    setDownLoad_id(id);
    setDownload_trigger(prev => prev + 1);  // this always changes so that getDetails in Print is getting hit and the print opens for same id
    setShouldPrint(true); // trigger print once data is ready
   }

      //Export
         const contentRef_export = useRef(null)
         const export_tbl = useReactToPrint({
           contentRef: contentRef_export,
           documentTitle: 'Quotation List'
         })

         //CSV
      const headers = [
        { label: 'Quotation Number', key: 'quotation_number' },
        { label: 'Client Name', key: 'client_name' },
        { label: 'Quotation Date', key: 'quotation_date' },
        { label: 'Validity Date', key: 'validity_date' },
        { label: 'Sub Total', key: 'sub_total' },
        { label: 'GST Percentage', key: 'gst_percentage' },
        { label: 'Total', key: 'total' },
        { label: 'Address', key: 'address' },
        { label: 'Payment Status', key: 'payment_status' },
      ];
      const downloadCSV = () => {
        if(quotation.length !== 0)
        {
          let csvContent = '';
        
        // Add headers
        csvContent += headers.map(header => `"${header.label}"`).join(',') + '\n';
    
        // Add data rows
        quotation.forEach(item => {
          const row = headers.map(header => {
            if(header.key === 'quotation_date')
              {
                if(item.quotation_date)
                {
                  const name = format(new Date(item.quotation_date),'dd-MM-yyyy')
                  return name
                }
              }
              else if(header.key === 'payment_status')
                {
                  if(item.payment_status !== 'undefined' && item.payment_status !== null)
                  {
                    const name = CapitalizeFirstLetter(item.payment_status)
                    return name
                  }
                }
             else if(header.key === 'validity_date')
                {
                  if(item.validity_date)
                  {
                    const name = format(new Date(item.validity_date),'dd-MM-yyyy')
                    return name
                  }
                }
            const value = item[header.key];
            return `"${value == null ? '' : value}"`;//handles if value is undefined or null
          });
          csvContent += row.join(',') + '\n';
        });
    
        // Create blob and download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
    
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'Quotation List.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    
        }
      };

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
        navigate('/edit-quotation',{
            state: {
              edit_id_val: id
            }
          })
    }

    //Update Payment Status
    const [quotation_id,setQuotation_id] = useState()
     //Toast
          const [toast_show,setToast_show] = useState(false)
          const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
          const [color,setColor] = useState('')
    const update_pay_status_fun = (id) =>
    {
        setUpdate_pay_status(true)
        setQuotation_id(id)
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
          placeholder="Search Quotations"
          />
      </InputGroup>

         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
              {/* Export */}
            <div>
              <Dropdown align="end">
                                  <Dropdown.Toggle className={styles.list_drp}
                                                   style={{pointerEvents: quotation.length !== 0 ? 'auto' : 'none'}}>
                                  Export As
                                  </Dropdown.Toggle>
                            
                                  <Dropdown.Menu className={styles.list_drp_menu}>
                                    <Dropdown.Item onClick={()=>downloadCSV()}>CSV</Dropdown.Item>
                                    <Dropdown.Item onClick={()=>export_tbl()}>PDF</Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
            </div>
            
           

            {/* Create */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/create-quotation')}>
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
            quotation.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Quotation No. <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('quotation_number')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('quotation_number')}/>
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
                            Quotation Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('quotation_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('quotation_date_format')}/>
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
                    Validity Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('validity_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('validity_date_format')}/>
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
                {quotation.map((val,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                         <td>
                       <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                               onClick={() => detail_fun(val.id)}>
                      {val.quotation_number !== 'undefined' && val.quotation_number !== null ? val.quotation_number : '-'}
                      </div>
                      </td>
                      <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                               onClick={() => client_detail_fun(val.client_id)}>
                          {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'} 
                        </div>
                      </td>

                        <td>
                        {val.quotation_date_format ? 
                          <div
                          className={styles.list_status_div}
                          style={{ backgroundColor: '#EDF1F5' }}
                      >
                           {val.quotation_date_format}
                      </div> 
                          : '-'}
                            
                        </td>

                        <td>
                        {val.total !== 'undefined' && val.total !== null ? `₹ ${val.total}` : '-'}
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
                        {val.payment_status !== 'undefined' && val.payment_status !== null ? get_status_fun(val.payment_status) : '-'}
                            
                        </td>
                       
                        <td>
                        <Dropdown>
      <Dropdown.Toggle className={styles.list_drp}>
      Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=> edit_fun(val.id)}>Edit Quotation</Dropdown.Item>
        <Dropdown.Item onClick={()=>update_pay_status_fun(val.id)}>Update Payment Status</Dropdown.Item>
        <Dropdown.Item onClick={()=> download_pdf(val.id)}>Download</Dropdown.Item>
        {/* <Dropdown.Item>Archive</Dropdown.Item> */}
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
          <PrintQuotation download_id={download_id}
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

       {/* Export */}
       <div className={styles.print_content} ref={contentRef_export}>
               <ExportLayout data={quotation}/>
              </div>

        {/* Moadal */}
        {
        update_pay_status &&
        <UpdatePaymetStatus
        show={update_pay_status}
        onHide={()=>setUpdate_pay_status(false)}
        quotation_id={quotation_id}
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

export default ListQuotation
