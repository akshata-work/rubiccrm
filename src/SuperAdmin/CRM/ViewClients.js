import React, { useEffect, useState } from 'react'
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
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';
import Onboarding from './Onboarding';
import Allocate from './Allocate';
import NoDataFound from '../CommonComponent/NoDataFound';

function ViewClients() {
    const dummy_clients = [
          { id: 1, name: 'Neeraj Shah',industry: 'Hotel', status: 'Social Media',  mobile_no: '9482929389', reffered_by: 'Sachin Patil' },
          { id: 2, name: 'John Doe',industry: 'IT', status: 'Hosting', mobile_no: '9950419992', reffered_by: 'Jane Smith' },
      ];
  
      const [clients,setClients] = useState([])
      const [originalClientData,setOriginalClientData] = useState([])
  
      useEffect(()=>{
          setClients(dummy_clients)
          setOriginalClientData(dummy_clients)
      },[])
     
      const [selectedRows, setSelectedRows] = useState([]);
      const [selectAll, setSelectAll] = useState(false);
      const handleHeaderCheckbox_fun = () => {
          handleHeaderCheckbox(clients,setSelectedRows,selectAll)
          setSelectAll(!selectAll);
      };
  
      const handleRowCheckbox_fun = (id) => {
          handleRowCheckbox(id,setSelectedRows)
          setSelectAll(false);  // Uncheck header checkbox
      };
  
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
             navigate('/cilent-details')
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
                val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.industry?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.mobile_no?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.reffered_by?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setClients(filteredData)
        }
        else
        {
            setClients(originalClientData)
        }
    }
  return (
    <>
       {/* Top Bar */}
       <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={styles.topbar_search_list}>
         <InputGroup className={`${styles.top_search_bar} w-100`}>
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


         </div>

         {/* Filter,Add,Action */}
         <div className={styles.topbar_filt_add_action_div}>
            <div className={`${styles.topbar_filt_add_div} ${styles.crm_topbar_filt_add_div}`}>
            {/* Export */}
            <div>
                <button className={`${styles.crm_export_btn} tbl_filter_btn`}>
                        Export
                </button>
            </div>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={() => navigate('/add-client')}>
                 Add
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
                    <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox_fun}
                        />
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')}/>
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
                            Referred By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('reffered_by')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('reffered_by')}/>
                                </div>
                        </div>
                    </th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {clients.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(val.id)}>
                        {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </div>
                            
                        </td>
                        
                        <td>
                        {val.industry !== 'undefined' && val.industry !== null ? val.industry : ''}
                        </td>

                        <td>
                        {
                        val.status !== 'undefined' && val.status !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {val.status}
                    </div> 
                    : ''}
                            
                        </td>
                       

                        <td>
                        {val.mobile_no !== 'undefined' && val.mobile_no !== null ? val.mobile_no : ''}
                            
                        </td>
                        <td>
                        <div className={styles.list_info_img_div}>
                        {val.reffered_by !== 'undefined' && val.reffered_by !== null ? val.reffered_by : ''}
                            </div>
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
     <Onboarding
     show={onboarding}
     onHide={()=> setOnboarding(false)}
     />

     <Allocate
     show={allocate}
     onHide={()=> setAllocate(false)}
     />
    </>
  )
}

export default ViewClients
