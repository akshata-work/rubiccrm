import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Col, Dropdown, FormSelect, Row, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import MessageToast from '../../../SuperAdmin/CommonComponent/MessageToast';
import AddTask from './AddTask';

function TaskList() {
    const dummy_pms = [
        {
            id: 1,
            task: 'PSD to HTML Conversion for the screens',
            reporter: 'Rashmi',
            status: 'In Progress',
            priority: 'High',
            subtask: '0/3',
            due_date: '20/04/2025'
        },
        {
            id: 2,
            task: 'PSD to HTML',
            reporter: 'Rashmi',
            status: 'In Progress',
            priority: 'High',
            subtask: '0/3',
            due_date: '20/04/2025'
        },
    ]

    const [data,setData] = useState([])
    const [orignalPms,setOrignalPms] = useState([])  
    //Add project
    const [add_modal,setAdd_modal] = useState(false)

    useEffect(()=>{
        setData(dummy_pms)
        setOrignalPms(dummy_pms)
    },[add_modal])
   

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sorted = GetTableSortColumn(data,column,sortConfig, setSortConfig)
    setData(sorted);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
    {
       navigate('/task-details')
    }

  

//Search bar
       const [search_val,setSearch_val] = useState('')
   
       const onHandle_fun = (e) =>
       {
           setSearch_val(e.target.value)

           if(e.target.value !== '')
           {
            const filteredData = orignalPms.filter((val)=>
                val.task?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.reporter?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.priority?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.subtask?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.due_date?.toLowerCase().includes(e.target.value.toLowerCase())
            )
            setData(filteredData)
           }
           else
           {
            setData(orignalPms)
           }
       }

//Toast
  const [toast_show,setToast_show] = useState(false)
  const [api_del_ter_msg,setApi_del_ter_msg] = useState('')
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
      placeholder="Search Task"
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
        data.length !== 0 ?
  <Table className={styles.list_main_table} responsive>
  <thead>
            <tr>
                <th></th>
                <th>
                    <div className='d-flex gap-2 align-items-center'>
                        Task <div className='d-flex gap-0 flex-column'>
                             {/* 'name' This name the name coming from the api should be same */}
                            <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('task')}/>
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('task')}/>
                            </div>
                    </div>
                </th>
                
                <th>
                <div className='d-flex gap-2 align-items-center'>
                        Reporter <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('reporter')}/>
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('reporter')}/>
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
                Subtask <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('subtask')}/>
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('subtask')}/>
                            </div>
                    </div>
                </th>

                <th>
                <div className='d-flex gap-2 align-items-center'>
                Due Date <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('due_date')}/>
                            </div>
                    </div>
                </th>
                
            </tr>
        </thead>
        <tbody>
              {data.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => detail_fun(val.id)}>
                         
                         {val.task !== 'undefined' && val.task !== null ? val.task : ''}
                          
                        </div>
                          
                      </td>
                      <td>
                      {val.reporter !== 'undefined' && val.reporter !== null ? val.reporter : ''}
                          
                      </td>
                      <td>
                        <div className={styles.list_status_div}>
                        {val.status !== 'undefined' && val.status !== null ? val.status : ''}
                        </div>
                      </td>
                      <td>
                      {val.priority !== 'undefined' && val.priority !== null ? val.priority : ''}
                      </td>
                      <td>
                      {val.subtask !== 'undefined' && val.subtask !== null ? val.subtask : ''}
                      </td>
                      <td>
                      {val.due_date !== 'undefined' && val.due_date !== null ? val.due_date : ''}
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
  show={add_modal}
  onHide={()=>setAdd_modal(false)}
  setToast_show={setToast_show}
  setToast_msg={setApi_del_ter_msg}/>

{
  toast_show &&
<MessageToast
  show={toast_show}
  setShow={setToast_show}
  api_msg={api_del_ter_msg}
/>
}
</>
)
}

export default TaskList
