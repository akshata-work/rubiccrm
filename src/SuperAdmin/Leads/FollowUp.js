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
import NoDataFound from '../CommonComponent/NoDataFound';

function FollowUp() {
     const dummy_leads = [
            { id: 1, name: 'Neeraj Shah', status: 'Closed', industry: 'Hotel', owner: 'Sachin Patil', remark: 'Sachin Patil' },
            { id: 2, name: 'John Doe', status: 'Open', industry: 'IT', owner: 'Jane Smith', remark: 'Jane Smith' },
        ];
    
        const [leads,setLeads] = useState([])
        const [orignalLeads,setOrignalLeads] = useState([])
    
        useEffect(()=>{
            setLeads(dummy_leads)
            setOrignalLeads(dummy_leads)
        },[])
       
        const [selectedRows, setSelectedRows] = useState([]);
        const [selectAll, setSelectAll] = useState(false);
        const handleHeaderCheckbox_fun = () => {
            handleHeaderCheckbox(leads,setSelectedRows,selectAll)
            setSelectAll(!selectAll);
        };
    
        const handleRowCheckbox_fun = (id) => {
            handleRowCheckbox(id,setSelectedRows)
            setSelectAll(false);  // Uncheck header checkbox
        };
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedLeads = GetTableSortColumn(leads,column,sortConfig, setSortConfig)
        setLeads(sortedLeads);
        };
         //Search bar
            const [search_val,setSearch_val] = useState('')
        
            const onHandle_fun = (e) =>
            {
                setSearch_val(e.target.value)

                if(e.target.value !== '')
                {
                    const filteredData = orignalLeads.filter((val)=>
                    val.name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.status?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.industry?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.owner?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    val.remark?.toLowerCase().includes(e.target.value.toLowerCase()) 
                    )
                    setLeads(filteredData)
                }
                else
                {
                    setLeads(orignalLeads)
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
        placeholder="Search Leads"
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
       <div className='d-flex gap-2'>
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
       </div>

    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          leads.length !== 0 ?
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
                          Lead Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Stage <div className='d-flex gap-0 flex-column'>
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
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Remark <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('remark')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('remark')}/>
                              </div>
                      </div>
                  </th>
                  <th></th>
              </tr>
          </thead>
          <tbody>
              {leads.map((lead,index) => (
                  <tr key={index}>
                      <td>
                          <Form.Check
                              type='checkbox'
                              checked={selectedRows.includes(index)}
                              onChange={() => handleRowCheckbox_fun(index)}
                          />
                      </td>
                      <td>
                          <div className={styles.list_info_img_div}>
                             
                          {lead.name !== 'undefined' && lead.name !== null ? lead.name : ''}
                          </div>
                          
                      </td>
                      <td>
                      {
                      lead.status !== 'undefined' && lead.status !== null ? 
                      <div
                      className={styles.list_status_div}
                      style={{ backgroundColor: '#AEE5AE54' }}
                  >
                      {lead.status}
                  </div> 
                  : ''}
                          
                      </td>
                      <td>
                      {lead.industry !== 'undefined' && lead.industry !== null ? lead.industry : ''}
                      </td>

                      <td>
                          <div className={styles.list_info_img_div}>
                          {lead.owner !== 'undefined' && lead.owner !== null ? lead.owner : ''}
                          </div>
                          
                      </td>
                      <td>
                      {lead.remark !== 'undefined' && lead.remark !== null ? lead.remark : ''}
                      </td>
                      <td>
                      <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Status
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item>Status</Dropdown.Item>
        <Dropdown.Item>Another Status</Dropdown.Item>
        <Dropdown.Item>Something else</Dropdown.Item>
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

export default FollowUp
