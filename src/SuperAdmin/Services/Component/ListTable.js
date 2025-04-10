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
              { id: 1, 
                service_name: 'Marketing', 
                service_code: 'Service123',
                category: 'SEO',
                price_rate: '500', 
                department: 'Marketing',
                status: 'Active'
            },
            { id: 2, 
                service_name: 'Development', 
                service_code: 'Service12555',
                category: 'Ads', 
                price_rate: '600', 
                department: 'Social Media',
                status: 'InActive'
            }
          ];
      
          const [serviceData,setServicedata] = useState([])
          const [orignalService,setOrignalService] = useState([])
      
          useEffect(()=>{
            //Status will be coming as 1 or 0 from the api need to convert it to Actve and InActive
            setServicedata(dummy_depts)
            setOrignalService(dummy_depts)
          },[])
         
          const [selectedRows, setSelectedRows] = useState([]);
          const [selectAll, setSelectAll] = useState(false);
          const handleHeaderCheckbox_fun = () => {
              handleHeaderCheckbox(serviceData,setSelectedRows,selectAll)
              setSelectAll(!selectAll);
          };
      
          const handleRowCheckbox_fun = (id) => {
              handleRowCheckbox(id,setSelectedRows)
              setSelectAll(false);  // Uncheck header checkbox
          };
      
          //Sorting
          const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
      
          const handleSort = (column) => {
          const sortedService = GetTableSortColumn(serviceData,column,sortConfig, setSortConfig)
          setServicedata(sortedService);
          };
           //Search bar
              const [search_val,setSearch_val] = useState('')
          
              const onHandle_fun = (e) =>
              {
                  setSearch_val(e.target.value)
  
                  if(e.target.value !== '')
                  {
                      const filteredData = orignalService.filter((val)=>
                      val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.service_code?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.category?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.price_rate?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.department?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      val.status?.toLowerCase().includes(e.target.value.toLowerCase()) 
                      )
                      setServicedata(filteredData)
                  }
                  else
                  {
                    setServicedata(orignalService)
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
        placeholder="Search Services"
        />
    </InputGroup>
       </div>


    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          serviceData.length !== 0 ?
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
                  Name <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Code <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_code')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_code')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Category <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('category')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('category')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Cost <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('price_rate')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('price_rate')}/>
                              </div>
                      </div>
                  </th>
                  <th>
                  <div className='d-flex gap-2 align-items-center'>
                  Department <div className='d-flex gap-0 flex-column'>
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('department')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('department')}/>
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
              {serviceData.map((val,index) => (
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
                             
                          {val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : ''}
                          </div>
                          
                      </td>
                      <td>
                      {val.service_code !== 'undefined' && val.service_code !== null ? val.service_code : ''}
                          
                      </td>
                      <td>
                      {val.category !== 'undefined' && val.category !== null ? val.category : ''}
                      </td>

                      <td>
                      {val.price_rate !== 'undefined' && val.price_rate !== null ? `₹ ${val.price_rate}` : ''}
                      </td>

                      <td>
                      {val.department !== 'undefined' && val.department !== null ? val.department : ''}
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
