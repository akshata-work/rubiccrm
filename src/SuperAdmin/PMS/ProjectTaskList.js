import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { MdSubdirectoryArrowRight } from "react-icons/md";

import { Col, Dropdown, FormSelect, Row, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';
import AddTask from './AddTask';
import AddSubTask from './AddSubTask';
import NoDataFound from '../CommonComponent/NoDataFound';


function ProjectTaskList() {
    const dummy_pms = [
        { id: 'RUQ9', sub_task: 'yes', name: 'CRM', owner: 'Vikram K', status: "Approved", priority: 'High',completion: '4/12',  duration: '12 Feb to 29 March'},
        { id: 'RUQ10',sub_task: 'yes', name: 'Neelams',owner: 'Preeti S', status: "On Hold", priority: 'Low', completion: '6/12', duration: '30 Feb to 40 March'},
        { id: 'RUQ10',sub_task: 'no', name: 'Neelams',owner: 'Preeti S', status: "On Hold", priority: 'High', completion: '6/12', duration: '30 Feb to 40 March'},
    ];

    const [pms,setPms] = useState([])
    const [orignalPmsTask,setOrignalPmsTask] = useState([])

    useEffect(()=>{
        setPms(dummy_pms)
        setOrignalPmsTask(dummy_pms)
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
       navigate('/task-details')
    }

   //Add btn option
   const add_btn_ref = useRef([])
   const add_btn_option_ref = useRef([])
   const [add_option,setAdd_option] = useState(false)

   const open_add_option_fun = () =>
   {
    add_btn_option_ref.current.classList.toggle(styles.pms_add_btn_option_main_div_display)
    setAdd_option(!add_option)
   }

   const handleOnclickOutside = (event) =>
   {
    if(
        add_btn_ref.current && !add_btn_ref.current.contains(event.target) &&
        add_btn_option_ref.current && !add_btn_option_ref.current.contains(event.target)
    )
    {
        add_btn_option_ref.current.classList.remove(styles.pms_add_btn_option_main_div_display)
    }
   }

   useEffect(()=>{
    if(add_option)
    {
        document.addEventListener('mousedown',handleOnclickOutside)
    }
    else
    {
        document.removeEventListener('mousedown',handleOnclickOutside)
    }
   },[add_option])

   //Add Task
   const [add_task,setAdd_task] = useState(false)
   const [sub_task,setSub_task] = useState(false)
  
   //Search bar
       const [search_val,setSearch_val] = useState('')
   
       const onHandle_fun = (e) =>
       {
           setSearch_val(e.target.value)
           if(e.target.value !== '')
           {
            const filteredData = orignalPmsTask.filter((val)=>
                val.id?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.owner?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.priority?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.completion?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.duration?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setPms(filteredData)
           }
           else
           {
            setPms(orignalPmsTask)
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

            {/* Add New Project */}
            <div className={styles.pms_add_btn_main_div}>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`}
                        onClick={()=>open_add_option_fun()}
                        ref={add_btn_ref}>
                 <FaPlus/> Add
                </button>
            
            {/* List Div */}
            <div className={styles.pms_add_btn_option_main_div} ref={add_btn_option_ref}>
                <button className={styles.pms_add_btn_option_btn}
                        onClick={() => setAdd_task(true)}>
                   Add Task
                </button>

                <button className={styles.pms_add_btn_option_btn}
                         onClick={() => setSub_task(true)}>
                   Add Sub Task
                </button>
            </div>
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
                            Task Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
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
                            Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')}/>
                                </div>
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Priority <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('priority')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('priority')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Completion <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('completion')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('completion')}/>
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
                            <MdSubdirectoryArrowRight 
                                  style={{display: val.sub_task === 'yes' ? 'block' : 'none'}}/> 
                                <p>
                                {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                                </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.owner !== 'undefined' && val.owner !== null ? val.owner : ''}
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
                        {val.priority !== 'undefined' && val.priority !== null ? val.priority : ''}
                            
                        </td>

                        <td>
                        {val.completion !== 'undefined' && val.completion !== null ? val.completion : ''}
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
      <AddTask
      show={add_task}
      onHide={()=>setAdd_task(false)}
      />

      <AddSubTask
       show={sub_task}
       onHide={()=>setSub_task(false)}
       />
    </>
  )
}

export default ProjectTaskList
