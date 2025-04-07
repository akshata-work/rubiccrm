import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Col, Dropdown, FormSelect, Row, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';
import AddPMS from './AddPMS';
import NoDataFound from '../CommonComponent/NoDataFound';

function ListPMS() {
     const dummy_pms = [
            { id: 'RUQ9', name: 'CRM', status: "Approved", percentage: '20',task: '4/12', owner: 'Vikram K', duration: '12 Feb to 29 March'},
            { id: 'RUQ10', name: 'Neelams', status: "On Hold", percentage: '30', task: '6/12',owner: 'Preeti S', duration: '30 Feb to 40 March'},
        ];
    
        const [pms,setPms] = useState([])
        const [orignalPms,setOrignalPms] = useState([])
    
        useEffect(()=>{
            setPms(dummy_pms)
            setOrignalPms(dummy_pms)
        },[])
       
        const [selectedRows, setSelectedRows] = useState([]);
        const [selectAll, setSelectAll] = useState(false);
        const handleHeaderCheckbox_fun = () => {
            handleHeaderCheckbox(pms,setSelectedRows,selectAll)
            setSelectAll(!selectAll);
        };
    
        const handleRowCheckbox_fun = (id) => {
            handleRowCheckbox(id,setSelectedRows)
            setSelectAll(false);  // Uncheck header checkbox
        };
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sorted = GetTableSortColumn(pms,column,sortConfig, setSortConfig)
        setPms(sorted);
        };
    
        const navigate = useNavigate()
    
        // Detail page
        const lead_detail_fun = (id) =>
        {
           navigate('/project-task-list')
        }

        //Add project
        const [add_modal,setAdd_modal] = useState(false)
    
    //Search bar
           const [search_val,setSearch_val] = useState('')
       
           const onHandle_fun = (e) =>
           {
               setSearch_val(e.target.value)

               if(e.target.value !== '')
               {
                const filteredData = orignalPms.filter((val)=>
                    val.id?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.percentage?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.task?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.owner?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.duration?.toLowerCase().includes(e.target.value.toLowerCase())
                )
                setPms(filteredData)
               }
               else
               {
                setPms(orignalPms)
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
          placeholder="Search Project"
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


            {/* Add New Project */}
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
            pms.length !== 0 ?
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
                            ID <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('id')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('id')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Project Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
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
                    Percentage <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('percentage')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('percentage')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Task <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('task')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('task')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Owner <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Duration <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('duration')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('duration')}/>
                                </div>
                        </div>
                    </th>
                    
                </tr>
            </thead>
            <tbody>
                {pms.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>

                        <td>
                        {val.id !== 'undefined' && val.id !== null ? val.id : ''}
                        </td>

                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(val.id)}>
                            <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </p>
                            </div>
                            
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
                        {val.percentage !== 'undefined' && val.percentage !== null ? `${val.percentage}%` : ''}
                            
                        </td>

                        <td>
                        {val.task !== 'undefined' && val.task !== null ? val.task : ''}
                        </td>

                        <td>
                        {val.owner !== 'undefined' && val.owner !== null ? val.owner : ''}
                        </td>

                        <td>
                        {val.duration !== 'undefined' && val.duration !== null ? val.duration : ''}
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
      <AddPMS
      show={add_modal}
      onHide={()=>setAdd_modal(false)}
      />
    </>
  )
}

export default ListPMS
