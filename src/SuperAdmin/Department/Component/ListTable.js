import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../../CommonFunctions/GetCheckBoxChecked';
import NoDataFound from '../../CommonComponent/NoDataFound';

//Icons
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";

function ListTable() {
  const dummy_depts = [
              { id: '12Dept', dept_code: 'DEPT12', dept_name: 'Information Technology', status: 'Active'},
              { id: '13Dept', dept_code: 'DEPT13', dept_name: 'Marketing', status: 'InActive'}
          ];
      
          const [deptData,setDeptdata] = useState([])
          const [orignalDept,setOrignalDept] = useState([])
      
          useEffect(()=>{
            //Status will be coming as 1 or 0 from the api need to convert it to Actve and InActive
            setDeptdata(dummy_depts)
            setOrignalDept(dummy_depts)
          },[])
         
          const [selectedRows, setSelectedRows] = useState([]);
          const [selectAll, setSelectAll] = useState(false);
          const handleHeaderCheckbox_fun = () => {
              handleHeaderCheckbox(deptData,setSelectedRows,selectAll)
              setSelectAll(!selectAll);
          };
      
          const handleRowCheckbox_fun = (id) => {
              handleRowCheckbox(id,setSelectedRows)
              setSelectAll(false);  // Uncheck header checkbox
          };
      
          //Sorting
          const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
      
          const handleSort = (column) => {
          const sortedDept = GetTableSortColumn(deptData,column,sortConfig, setSortConfig)
          setDeptdata(sortedDept);
          };
           //Search bar
              const [search_val,setSearch_val] = useState('')
          
              const onHandle_fun = (e) =>
              {
                  setSearch_val(e.target.value)
  
                  if(e.target.value !== '')
                  {
                      const filteredData = orignalDept.filter((val)=>
                      val.dept_code?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.dept_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.status?.toLowerCase().includes(e.target.value.toLowerCase()) 
                      )
                      setDeptdata(filteredData)
                  }
                  else
                  {
                    setDeptdata(orignalDept)
                  }
                  
              }
  return (
    <>
       {/* Top Bar */}
    <div className={`${styles.top_bar_main_div} ps-0 pe-0`}>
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
        placeholder="Search Departments"
        />
    </InputGroup>
       </div>


    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          deptData.length !== 0 ?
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
                          Department Code <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('dept_code')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('dept_code')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                          Department Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('dept_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('dept_name')}/>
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

                  <th></th>
              </tr>
          </thead>
          <tbody>
              {deptData.map((val,index) => (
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
                             
                          {val.dept_code !== 'undefined' && val.dept_code !== null ? val.dept_code : ''}
                          </div>
                          
                      </td>
                      <td>
                      {val.dept_name !== 'undefined' && val.dept_name !== null ? val.dept_name : ''}
                          
                      </td>
                      <td>
                      {val.status !== 'undefined' && val.status !== null ? val.status : ''}
                      </td>

                      
                      <td>
                        <div className={styles.dept_serv_action_main_div}>
                          {/* View */}
                          <div className={styles.dept_serv_action_div}>
                             <IoEyeOutline/>
                          </div>

                           {/* Edit */}
                           <div className={styles.dept_serv_action_div}>
                             <FaRegEdit/>
                          </div>

                           {/* Delete */}
                           <div className={styles.dept_serv_action_div}>
                             <RiDeleteBinLine/>
                          </div>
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
    </>
  )
}

export default ListTable
