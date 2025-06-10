import React, { useEffect, useRef, useState,lazy } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
//import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';

import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddStatusCRM } from '../../CommonData/AddStatusCRM';
import { useReactToPrint } from 'react-to-print';
import Loader from '../../CommonComponents/Loader';
import ExportLayout from './ExportLayout/ExportLayout';
import useGetSources from '../../CustomHooks/useGetSources';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import { GetUserList } from '../../CommonFunctions/GetUserList';
const Archieve = lazy(() => import('./Archieve'));
const Onboarding = lazy(() => import('./Onboarding'));

function ViewClients() {
  
      const [clients,setClients] = useState([])
      const [originalClientData,setOriginalClientData] = useState([])
      const [page_id,setPage_id] = useState(1);
      const [total_pages,setTotal_pages] = useState()
      const [loading,setLoading] = useState(false)
      const [archive_modal,setArchive_modal] = useState(false)
      
       //Token
        const auth_token = useSelector((state)=>state.crm_authData.token)

      useEffect(()=>{
         get_clent_list()
      },[page_id,archive_modal])

      const get_clent_list = async() =>
      {
        try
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
            const data = res_data.clients.filter((val)=>val.status === 1).map((val)=>({
                ...val,
                status_name: val.status === 1 ? 'Active' : 'In Active'
            }))
            //console.log('res_data_list:',data)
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
      catch(error)
      {
        console.error('API error:',error)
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


    //Search bar
    const [search_val,setSearch_val] = useState('')

    const onHandle_fun = (e) =>
    {
        setSearch_val(e.target.value)

        if(e.target.value !== '')
        {
            const filteredData = originalClientData.filter((val) => 
                val.company_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.industry_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.mobile_no?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.current_revenue?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status_name?.toLowerCase().includes(e.target.value.toLowerCase())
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

         filter_btn_div_ref.current.classList.toggle('btn-active'); //Add bg on cick
        }
        
        //Closing the filter drp when clicked outside the div
        const handleClickOutside = (event) => 
         {
             if(filter_option_ref.current && !filter_option_ref.current.contains(event.target) &&
             filter_btn_div_ref.current && !filter_btn_div_ref.current.contains(event.target))
                {
                 filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
                 filter_btn_div_ref.current.classList.remove('btn-active'); //Removing the active color of filter button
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
                filter_btn_div_ref.current.classList.remove('btn-active'); //remove bg on cick
            }
            else
            {
                setClients([])
                setOriginalClientData([])

                //Hide the box
                filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
                filter_btn_div_ref.current.classList.remove('btn-active'); // bg on cick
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
      filter_btn_div_ref.current.classList.remove('btn-active'); // bg on cick
    }

    //Delete Lead
     //Toast
      const [toast_show,setToast_show] = useState(false)
                const [api_del_msg,setApi_del_msg] = useState('')
                const [color,setColor] = useState('')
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

  //Service
  const service_pg = (id) =>
  {
    navigate('/services',{
      state: {
        clientId: id
      }
    })
  }
  
  //CSV
  const source_arr = useGetSources()
  const getSource = (id) =>
  {
    if(source_arr.length !== 0)
    {
      const result = source_arr.filter((val)=>val.id === parseInt(id))
      if(result.length !== 0)
      {
        return result[0].source_name
      }
      else
      {
        return ''
      }
    }
  }

  //State
  const getState = (id) =>
  {
    return 'Goa'
  }
  const headers = [
    { label: 'Company Name', key: 'company_name' },
    { label: 'Industry', key: 'industry_name' },
    { label: 'Website Url', key: 'website_url' },
    { label: 'Email', key: 'email' },
    { label: 'Mobile No', key: 'mobile_no' },
    { label: 'Phone No', key: 'phone_no' },
    { label: 'No. of Employees', key: 'no_of_employees' },
    { label: 'Annual Revenue', key: 'annual_revenue' },
    { label: 'GST No.', key: 'gst_no' },
    { label: 'Source', key: 'source' },//id comes from api
    { label: 'Referred By', key: 'referred_by' },
    { label: 'Services', key: 'services' }, //array comes
    { label: 'Street', key: 'street' },
    { label: 'City', key: 'city' },
    { label: 'State', key: 'state' },
    { label: 'Pincode', key: 'pincode' },
    { label: 'Status', key: 'status_name' },
  ];
  const downloadCSV = () => {
    if(clients.length !== 0)
    {
      let csvContent = '';
    
    // Add headers
    csvContent += headers.map(header => `"${header.label}"`).join(',') + '\n';

    // Add data rows
    clients.forEach(item => {
      const row = headers.map(header => {
        if (header.key === 'services') {
          return `"${(item.services || []).map(s => s.service_name).join(', ')}"`; //handles if array is empty
        }
        else if(header.key === 'source')
            {
              if(item.source !== 'undefined' && item.source !== null)
              {
                const name = getSource(item.source) 
                return name
              }
            }
            else if(header.key === 'state')
              {
                if(item.state !== 'undefined' && item.state !== null)
                {
                  const name = getState(item.state) 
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
    link.setAttribute('download', 'Clients List.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    }
  };

   //List of users
      const [user,setUser] = useState([])
      useEffect(()=>{
        getUser()
      },[])
  
      const getUser = async() =>
      {
           try
                  {
                    const res_data = await GetUserList(auth_token);
                    //console.log('user list:',res_data)
                    if(res_data.status === '1')
                    {
                      setUser(res_data.data)
                    }
                    else 
                    {
                      setUser([])
                    }
                  }
                  catch(error)
                  {
                     console.error('API error:',error)
                  }
      }

       const [num_id,setNum_id] = useState()
          const get_num = (index) =>
          {
            if(num_id !== index)
      {
        setNum_id(index)
      }
      else
      {
        setNum_id()
      }
          }
    const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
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
        <IoSearch  style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
         onKeyDown={(e)=>onkey_down(e)}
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
            <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}
                      style={{pointerEvents: clients.length !== 0 ? 'auto' : 'none'}}>
      Export As
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>downloadCSV()}>CSV</Dropdown.Item>
        <Dropdown.Item onClick={()=>export_client_tbl()}>PDF</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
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
                                        status_arr.length !== 0 ?
                                        status_arr.map((val,index)=>{
                                            return <option value={val.value} key={index}>{val.name}</option>
                                        })
                                        :
                                        <option value='' disabled>0 Data</option>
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
                                    {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
                                    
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry_name')}/>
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
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_name')}/>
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
                        {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : '-'}
                            </div>
                            
                        </td>
                        
                        <td>
                        {val.industry_name !== 'undefined' && val.industry_name !== null ? val.industry_name : '-'}
                        </td>
                       

                        <td>
                            {val.mobile_no !== 'undefined' && val.mobile_no !== null ? 
                        <span onClick={()=>get_num(index)}
                              style={{cursor: 'pointer'}}>
                          {num_id === index ? val.mobile_no : '**********'}  
                        </span>
                         : '-'} 
                        </td>
                        <td>
                        {val.current_revenue !== 'undefined' && val.current_revenue !== null ? 
                        `₹ ${val.current_revenue}`
                        : '-'}
                        </td>

                        <td style={{color: val.status === 1 ? 'green' : '#dc3545'}}>
                        {val.status_name !== 'undefined' && val.status_name !== null ? val.status_name : '-'}
                        </td>

                        <td>
                             <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Action
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        {/* <Dropdown.Item onClick={()=>setOnboarding(true)}>Onboarding</Dropdown.Item> */}
        <Dropdown.Item onClick={()=>service_pg(val.id)}>Add Service</Dropdown.Item>
        <Dropdown.Item onClick={()=>delete_lead(val.id)}>Delete</Dropdown.Item>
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
     

      {/* Toast */}
      {
        archive_modal &&
        <Archieve
        show={archive_modal}
        onHide={()=> setArchive_modal(false)}
        client_id={client_id}
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }

{
        toast_show &&
        <MessageToast
        show={toast_show}
        setShow={setToast_show}
        api_msg={api_del_msg}
        color={color}/>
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
