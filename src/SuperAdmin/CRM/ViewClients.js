import React, { useEffect, useRef, useState,lazy } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
//import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';

import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddStatusCRM } from '../../CommonData/AddStatusCRM';
import { useReactToPrint } from 'react-to-print';
import Loader from '../../CommonComponents/Loader';
import ExportLayout from './ExportLayout/ExportLayout';
const Archieve = lazy(() => import('./Archieve'));
const Onboarding = lazy(() => import('./Onboarding'));
const Allocate = lazy(()=>import('./Allocate'));
const AssignServerModal = lazy(()=>import('./AssignServerModal'));

function ViewClients() {
  
      const [clients,setClients] = useState([])
      const [originalClientData,setOriginalClientData] = useState([])
      const [page_id,setPage_id] = useState(1);
      const [total_pages,setTotal_pages] = useState()
      const [loading,setLoading] = useState(false)
      
       //Token
        const auth_token = useSelector((state)=>state.crm_authData.token)

      useEffect(()=>{
         get_clent_list()
      },[page_id])

      const get_clent_list = async() =>
      {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/list?page_id=${page_id}`,{
         method: 'GET',
         headers: {
            'x-auth-token': auth_token
         }
        })

        const res_data = await response.json()
        //console.log('res_data_list:',res_data)
        if(res_data.status === '1')
        {
            const data = res_data.clients.map((val)=>({
                ...val,
                status: val.status === 1 ? 'Active' : 'InActive'
            }))
          setClients(data)
          setOriginalClientData(data)
          setTotal_pages(res_data.total_pages)
          setLoading(true)
        }
        else
        {
            setClients([])
        }
        
      }
     
      // const [selectedRows, setSelectedRows] = useState([]);
      // const [selectAll, setSelectAll] = useState(false);
      // const handleHeaderCheckbox_fun = () => {
      //     handleHeaderCheckbox(clients,setSelectedRows,selectAll)
      //     setSelectAll(!selectAll);
      // };
  
      // const handleRowCheckbox_fun = (id) => {
      //     handleRowCheckbox(id,setSelectedRows)
      //     setSelectAll(false);  // Uncheck header checkbox
      // };
  
      //Sorting
      const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
      const handleSort = (column) => {
      const sortedLeads = GetTableSortColumn(clients,column,sortConfig, setSortConfig)
      setClients(sortedLeads);
      };
    
      //Navigate
       const navigate = useNavigate()
      
          // Detail page
          const lead_detail_fun = (id) =>
          {
             navigate('/cilent-details',{
                state:{
                    client_id: id
                }
             })
          }

    // OnBoarding
    const [onboarding,setOnboarding] = useState(false)

    //Allocate
    const [allocate,setAllocate] = useState(false)

    //Search bar
    const [search_val,setSearch_val] = useState('')

    const onHandle_fun = (e) =>
    {
        setSearch_val(e.target.value)

        if(e.target.value !== '')
        {
            const filteredData = originalClientData.filter((val) => 
                val.company_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.industry_type?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                //val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.mobile_no?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.current_revenue?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setClients(filteredData)
        }
        else
        {
            setClients(originalClientData)
        }
    }

      //Pagination
  const handle_pagination_change = (e) =>
    {
      setPage_id(e.target.value)
    }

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
    
        //Status array
        const status_arr = AddStatusCRM
    const [formData,setFormData] = useState({
        assigned_to: '',
        status: ''
        })
    
    const [filters,setFilters] = useState({})

    const handle_change = async (e) =>
    {
        const {name,value} = e.target
        const updateFilters = {...filters}

        updateFilters[name] = value
        setFormData(updateFilters)
        setFilters(updateFilters)

        const queryString = new URLSearchParams(updateFilters).toString()
        //console.log('queryString:',queryString)
        if(queryString)
        {
           const url = `${process.env.REACT_APP_BASE_URL}client/list?${queryString}`
           //console.log(url)
           const response = await fetch(url,{
            method: 'GET',
            headers: {
                'x-auth-token': auth_token
             }
            })

            const res_data = await response.json()
            //console.log('res_data_filter:',res_data)
            if(res_data.status === '1')
            {
                setClients(res_data.clients)
                setOriginalClientData(res_data.clients)
                //setTotal_pages(res_data.total_pages)

                //Hide the box
                filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
            }
            else
            {
                setClients([])
                setOriginalClientData([])

                //Hide the box
                filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
            }
        }
    }

    //On Clear
    const no_filter_fun = () =>
    {
      setPage_id(1)
      get_clent_list()

      setFormData({
        assigned_to: '',
        status: ''
      })

      //Hide the box
      filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
    }

    //Delete Lead
     //Toast
    const [archive_modal,setArchive_modal] = useState(false)
    const [client_id,setClient_id] = useState()
    const delete_lead = async (id) =>
    {
        setClient_id(id)
        setArchive_modal(true)
    }

    //Export
    const contentRef = useRef(null)
    const export_client_tbl = useReactToPrint({
      contentRef: contentRef,
      documentTitle: 'Client List'
    })

    //Assign Server
    const [assign_modal,setAssign_modal] = useState()
    const [assign_client_id,setAssign_client_id] = useState()
    const assign_server = (id) =>
    {
      setAssign_client_id(id)
      setAssign_modal(true)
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
        <IoSearch  style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
        style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Client"
          />
      </InputGroup>
      
      {/* Pagination */}
              <div className='d-flex gap-2 align-items-center'>
               <Form.Group className='d-flex align-items-center gap-2'>
                  <Form.Label className={styles.top_pag_drp_label}>
                      Showing
                  </Form.Label>
                  <FormSelect name='page_num'
                              className={styles.top_pag_drp}
                              onChange={(e)=>handle_pagination_change(e)}>
                                  {
                                      total_pages > 0 &&
                                      Array.from({ length: total_pages }, (_, i) => i + 1).map((val,index)=>{
                                        return <option value={val} key={index}>{val}</option>
                                      })
                                  }
                  </FormSelect>
               </Form.Group>
      
               <p className={styles.top_pag_remain_val}>
                  of <span>{total_pages}</span> result
               </p>
              </div>

         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={`${styles.topbar_filt_add_div} ${styles.crm_topbar_filt_add_div}`}>
            {/* Export */}
            <div>
                <button className={`${styles.crm_export_btn} tbl_filter_btn`}
                        onClick={()=>export_client_tbl()}>
                        Export
                </button>
            </div>

             {/* Filter */}
                        <div className='tbl_filter_btn_main_div'>
                            <button className='tbl_filter_btn'
                                    onClick={()=> show_filter_option()}
                                    ref={filter_btn_div_ref}>
                                     <PiSlidersHorizontal/> Filter
                            </button>
                        {/* Filter_drp_content */}
                    <div className={styles.tbl_filter_content} ref={filter_option_ref}>
                      {/* Status */}
                       <Form.Group className={styles.add_form_grp}>
                        <Form.Label className={styles.add_form_label}>
                        Status
                        </Form.Label>
                        <Form.Select name='status'
                                     className={styles.add_form_input}
                                     value={formData.status}
                                     style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                                      fontSize: formData.status === "" ? "13px" : "16px",
                                      fontWeight: formData.status === "" ? "300px" : "400", }} 
                                      onChange={(e)=> handle_change(e)}>
                                    <option value='' disabled>Select</option>
                                    {
                                        status_arr.length !== 0 &&
                                        status_arr.map((val,index)=>{
                                            return <option value={val.value} key={index}>{val.name}</option>
                                        })
                                    }
                                    
                        </Form.Select>
                      </Form.Group>
            
                      {/* Assigned To */}
                      <Form.Group className={styles.add_form_grp}>
                        <Form.Label className={styles.add_form_label}>
                        Assigned To
                        </Form.Label>
                        <Form.Select name='assigned_to'
                                     className={styles.add_form_input}
                                     value={formData.assigned_to}
                                     style={{ color: formData.assigned_to === "" ? "#CBCBCB" : "#000000",
                                      fontSize: formData.assigned_to === "" ? "13px" : "16px",
                                      fontWeight: formData.assigned_to === "" ? "300px" : "400", }} 
                                      onChange={(e)=> handle_change(e)}>
                                    <option value='' disabled>Select</option>
                                    <option value='1'>Vikash Kumar</option>
                                    <option value='2'>Preeti Savant</option>
                                    <option value='3'>Amit</option>
                                    
                        </Form.Select>
                      </Form.Group>
            
                      {/* Clear */}
                      <button className={styles.no_filter_option} onClick={()=>no_filter_fun()}>
                        Clear
                      </button>
                    </div>
                        </div>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={() => navigate('/add-client')}>
                 + Add
                </button>
            </div>
            </div>
         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            clients.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    {/* <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox_fun}
                        />
                    </th> */}
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry_type')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry_type')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} 
                                //onClick={() => handleSort('service_name')}
                                />
                                <FaAngleDown className={styles.list_angle} 
                                //onClick={() => handleSort('service_name')}
                                />
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Mobile No. <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile_no')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile_no')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Current Revenue <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('current_revenue')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('current_revenue')}/>
                                </div>
                        </div>
                    </th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {clients.map((val,index) => (
                    <tr key={index}>
                        {/* <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td> */}
                        <td>{index+1}</td>
                        <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(val.id)}>
                        {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : ''}
                            </div>
                            
                        </td>
                        
                        <td>
                        {val.industry_type !== 'undefined' && val.industry_type !== null ? val.industry_type : ''}
                        </td>

                        <td>
                        {/* {
                        val.service_name !== 'undefined' && val.service_name !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {val.service_name}
                    </div> 
                    : ''} */}
                            
                        </td>
                       

                        <td>
                        {val.mobile_no !== 'undefined' && val.mobile_no !== null ? val.mobile_no : ''}
                            
                        </td>
                        <td>
                        {val.current_revenue !== 'undefined' && val.current_revenue !== null ? 
                        `₹ ${val.current_revenue}`
                        : ''}
                        </td>
                        <td>
                             <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Action
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>setOnboarding(true)}>Onboarding</Dropdown.Item>
        <Dropdown.Item onClick={()=>setAllocate(true)}>Allocate</Dropdown.Item>
        <Dropdown.Item>Status</Dropdown.Item>
        <Dropdown.Item onClick={()=>delete_lead(val.id)}>Delete</Dropdown.Item>
        <Dropdown.Item onClick={()=>assign_server(val.id)}>Add Server</Dropdown.Item>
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
     
     {/* Modal */}
     {
        onboarding &&
        <Onboarding
        show={onboarding}
        onHide={()=> setOnboarding(false)}
        />
     }
     
     {
        allocate &&
        <Allocate
        show={allocate}
        onHide={()=> setAllocate(false)}
        />
     }

      {/* Toast */}
      {
        archive_modal &&
        <Archieve
        show={archive_modal}
        onHide={()=> setArchive_modal(false)}
        client_id={client_id}/>
      }

      {
        assign_modal &&
        <AssignServerModal
        show={assign_modal}
        onHide={()=> setAssign_modal(false)}
        assign_client_id={assign_client_id}/>
      }

      {/* Export */}
      <div className={styles.print_content} ref={contentRef}>
       <ExportLayout/>
      </div>
      </>
      :
      <Loader/>
    }
    </>
  )
}

export default ViewClients
