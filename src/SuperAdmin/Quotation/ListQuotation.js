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
import NoDataFound from '../CommonComponent/NoDataFound';

function ListQuotation() {
    const dummy_quotation = [
        { id: 1, name: 'Neeraj Shah', cost: "23680", status: 'Social Media',type: 'Yearly', due_date: '7 March 2025', owner: 'Sachin Patil'},
        { id: 2, name: 'John Doe', cost: "25680", status: 'Website',type: 'Monthly', due_date: '23 March 2025', owner: 'Jane Smith'},
    ];

    const [quotation,setQuotation] = useState([])
    const [originalQuotation,setOriginalQuotation] = useState([])

    useEffect(()=>{
        setQuotation(dummy_quotation)
        setOriginalQuotation(dummy_quotation)
    },[])
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const handleHeaderCheckbox_fun = () => {
        handleHeaderCheckbox(quotation,setSelectedRows,selectAll)
        setSelectAll(!selectAll);
    };

    const handleRowCheckbox_fun = (id) => {
        handleRowCheckbox(id,setSelectedRows)
        setSelectAll(false);  // Uncheck header checkbox
    };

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
      
    }

     //Search bar
        const [search_val,setSearch_val] = useState('')
    
        const onHandle_fun = (e) =>
        {
            setSearch_val(e.target.value)

            if(e.target.value !== '')
            {
                const filtered_data = originalQuotation.filter((val)=>
                 val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.cost?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.type?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.due_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                val.owner?.toLowerCase().includes(e.target.value.toLowerCase()) 
                )
                setQuotation(filtered_data)
            }
            else
            {
                setQuotation(originalQuotation)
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
          placeholder="Search Quotations"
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
            
            {/* Action */}
            <div>
                <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
                </FormSelect>
            </div>

            {/* Create */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/create-quotation')}>
                 <FaPlus/> Create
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
                    <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox_fun}
                        />
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('cost')}/>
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
                            Type <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('type')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('type')}/>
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
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Managed By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('owner')}/>
                                </div>
                        </div>
                    </th>
                    
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {quotation.map((val,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                            <div className={styles.list_info_img_div} onClick={() => detail_fun(val.id)}>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </div>
                            
                        </td>

                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : ''}
                            
                        </td>

                        <td>
                        {val.status !== 'undefined' && val.status !== null ? val.status : ''}
                            
                        </td>
                        <td>
                        {
                        val.type !== 'undefined' && val.type !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {val.type}
                    </div> 
                    : ''}
                            
                        </td>
                        <td>
                        {
                        val.due_date !== 'undefined' && val.due_date !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: '#AEE5AE54' }}
                    >
                        {val.due_date}
                    </div> 
                    : ''}
                            
                        </td>

                        <td>
                            <div className={styles.list_info_img_div}>
                            {val.owner !== 'undefined' && val.owner !== null ? val.owner : ''}
                            </div>
                            
                        </td>
                       
                        <td>
                        <Dropdown>
      <Dropdown.Toggle className={styles.list_drp}>
      Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item>Edit Service</Dropdown.Item>
        <Dropdown.Item>Update Quotation Download</Dropdown.Item>
        <Dropdown.Item>Download</Dropdown.Item>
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
  )
}

export default ListQuotation
