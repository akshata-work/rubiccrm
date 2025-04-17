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

function ListProforma() {
     const [data,setData] = useState([])
        const [originalData,setOriginalData] = useState([])

        const dummy_data = [
            {
                id: 4,
                client_id: 6,
                client_name: "Development",
                address: "Mala,Panjim,Goa",
                quotation_date: "2025-04-19",
                validity_date: "2025-04-24",
                includes_gst: false,
                note: "Testingg",
                terms: "Termss",
                total: "690.00",
                payment_status: "pending",
                created_at: "2025-04-11T19:51:40.000Z"
            },
        ]
    
        useEffect(()=>{
            //API
            getQuotation_list()
           
        },[])
        
        //Token
        const auth_token = useSelector((state)=>state.crm_authData.token) 
        const [loading,setLoading] = useState(false)
        const getQuotation_list = async () =>
        {
            setData(dummy_data)
            setOriginalData(dummy_data)
            setLoading(true)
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
                     val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.quotation_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.total?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.validity_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.payment_status?.toLowerCase().includes(e.target.value.toLowerCase())
                    )
                    setData(filtered_data)
                }
                else
                {
                    setData(originalData)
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
         style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Proforma"
          />
      </InputGroup>


        {/* Pagination */}
        <div className='d-flex gap-2 align-items-center'>
         <Form.Group className='d-flex align-items-center gap-2'>
            <Form.Label className={styles.top_pag_drp_label}>
                Showing
            </Form.Label>
            <FormSelect name='page_num'
                        className={styles.top_pag_drp}>
                        <option value='1'>1</option>
                        <option value='20'>20</option>
            </FormSelect>
         </Form.Group>

         <p className={styles.top_pag_remain_val}>
            of <span>60</span> result
         </p>
        </div>
         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            {/* Filter */}
            <div>
                <button className='tbl_filter_btn'>
                         <PiSlidersHorizontal/> Filter
                </button>
            </div>
            
           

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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('quotation_date')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('quotation_date')}/>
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('validity_date')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('validity_date')}/>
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
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : ''}
                            </div>
                            
                        </td>

                        <td>
                        {val.quotation_date !== 'undefined' && val.quotation_date !== null ? 
                          <div
                          className={styles.list_status_div}
                          style={{ backgroundColor: '#AEE5AE54' }}
                      >
                          {val.quotation_date}
                      </div> 
                          : ''}
                            
                        </td>

                        <td>
                        {val.total !== 'undefined' && val.total !== null ? `₹ ${val.total}` : ''}
                        </td>
                        <td>
                        {
                        val.validity_date !== 'undefined' && val.validity_date !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {val.validity_date}
                    </div> 
                    : ''}
                            
                        </td>
                        <td>
                        {val.payment_status !== 'undefined' && val.payment_status !== null ? CapitalizeFirstLetter(val.payment_status) : ''}
                            
                        </td>
                       
                        <td>
                        <Dropdown>
      <Dropdown.Toggle className={styles.list_drp}>
      Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item>Update Payment Status</Dropdown.Item>
        <Dropdown.Item >Download</Dropdown.Item>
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

      
        </>
        :
        <Loader/>
    }
    </>
  )
}

export default ListProforma
