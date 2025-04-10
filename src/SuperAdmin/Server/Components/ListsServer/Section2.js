import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import {  Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';
import AddModal from './AddModal';
import NoDataFound from '../../../CommonComponent/NoDataFound';

function Section2() {
    const dummy_server = [
        { id: 1, name: 'Neeraj Shah', server_type: "GoDaddy", amount: '23491', status: 'Yearly', industry: 'Hotel', owner: 'Sachin Patil'},
        { id: 2, name: 'John Doe', server_type: "AWS", amount: '25491', status: 'Monthly', industry: 'IT', owner: 'Jane Smith'},
    ];

    const [server,setServer] = useState([])
    const [originalServer,setOriginalServer] = useState([])

    useEffect(()=>{
        //check status how it is coming from ai if it is coming as digit than convert
        setServer(dummy_server)
        setOriginalServer(dummy_server)
    },[])
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const handleHeaderCheckbox_fun = () => {
        handleHeaderCheckbox(server,setSelectedRows,selectAll)
        setSelectAll(!selectAll);
    };

    const handleRowCheckbox_fun = (id) => {
        handleRowCheckbox(id,setSelectedRows)
        setSelectAll(false);  // Uncheck header checkbox
    };

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedServer = GetTableSortColumn(server,column,sortConfig, setSortConfig)
    setServer(sortedServer);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
    {
       navigate('/server-details')
    }

    //Add Modal
    const [add_modal,setAdd_modal] = useState(false)
    
    //Search bar
    const [search_val,setSearch_val] = useState('')
       
    const onHandle_fun = (e) =>
    {
        setSearch_val(e.target.value)

        if(e.target.value !== '')
        {
            const filteredData = originalServer.filter((val)=>
                val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.server_type?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.amount?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.industry?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.owner?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setServer(filteredData)
        }
        else
        {
            setServer(originalServer)
        }
    }
  return (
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
          placeholder="Search Server"
          />
      </InputGroup>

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

            {/* Action */}
            <div>
                <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
                </FormSelect>
            </div>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>setAdd_modal(true)}>
                 <FaPlus/> Add
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            server.length !== 0 ?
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
                            Server Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Server Type <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('server_type')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('server_type')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Amount <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('amount')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('amount')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')}/>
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
                            Lead Owner <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                </div>
                        </div>
                    </th>
                    
                </tr>
            </thead>
            <tbody>
                {server.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => detail_fun(val.id)}>
                                
                                <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.server_type !== 'undefined' && val.server_type !== null ? val.server_type : ''}
                        </td>

                        <td>
                        {val.amount !== 'undefined' && val.amount !== null ? `₹${val.amount}` : ''}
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
                        {val.industry !== 'undefined' && val.industry !== null ? val.industry : ''}
                        </td>

                        <td>
                            <div className={styles.list_info_img_div}>
                               
                                <p>
                                {val.owner !== 'undefined' && val.owner !== null ? val.owner : ''}
                            </p>
                            </div>
                            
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
      <AddModal 
      show={add_modal}
      onHide={()=>setAdd_modal(false)}
      />
      </>
   
  )
}

export default Section2
