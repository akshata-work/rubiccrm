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

function ListPMS() {
     const dummy_pms = [
            { id: 1, name: 'Neeraj Shah', proj_cost: "23991", client: 'Hotel', team: 'Vikram K', duration: '12 Feb to 29 March'},
            { id: 2, name: 'John Doe', proj_cost: "25991", client: 'Industry', team: 'Preeti S', duration: '30 Feb to 40 March'},
        ];
    
        const [pms,setPms] = useState([])
    
        useEffect(()=>{
            setPms(dummy_pms)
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
          // navigate('/lead-details')
        }
  return (
    <>
       {/* Top Bar */}
       <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={styles.topbar_search_list}>
         <InputGroup className={styles.top_search_bar}>
        <InputGroup.Text>
        <IoSearch/>
        </InputGroup.Text>
        <Form.Control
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

            {/* Action */}
            <div>
                <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
                </FormSelect>
            </div>

            {/* Add New Project */}
            <div>
                <button className='tbl_add_btn' onClick={()=>navigate('/add-project')}>
                 <FaPlus/> Add Project
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            pms.length !== 0 &&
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
                            Project Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Project Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('proj_cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('proj_cost')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('client')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Team <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('team')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('team')}/>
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
                    
                    <th></th>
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
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(val.id)}>
                                <div className={styles.list_img_div}></div>
                                <p>
                            {val.name !== 'undefined' && val.name !== null ? val.name : ''}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                        {val.proj_cost !== 'undefined' && val.proj_cost !== null ? `₹${val.proj_cost}` : ''}
                        </td>
                        <td>
                        {val.client !== 'undefined' && val.client !== null ? val.client : ''}
                            
                        </td>
                        <td>
                        {val.team !== 'undefined' && val.team !== null ? val.team : ''}
                        </td>

                        <td>
                        {val.duration !== 'undefined' && val.duration !== null ? val.duration : ''}
                        </td>
                       
                        <td>
                        <Dropdown>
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
        }
      </div>
      {/* End of List */}

      {/* Information */}
      <div className={styles.pms_info_main_div}>
       <Row className='m-0'>
         <Col lg={6}>
         <Row className={styles.pms_info_row}>
            <Col md={3} className='p-0'>
            <p className={styles.pms_info_title}>
            Client
            </p>
            </Col>

            <Col md={9} className='p-0'>
            <p className={styles.pms_info_data}>
            Veara Creatives LLP, Panjim Goa
            </p>
            </Col>
         </Row>

         <Row className={styles.pms_info_row}>
            <Col md={3} className='p-0'>
            <p className={styles.pms_info_title}>
            Duration
            </p>
            </Col>

            <Col md={9} className='p-0'>
            <p className={styles.pms_info_data}>
            12 February 2023 to 29 February 2025
            </p>
            </Col>
         </Row>

         <Row className={styles.pms_info_row}>
            <Col md={3} className='p-0'>
            <p className={styles.pms_info_title}>
            Remark
            </p>
            </Col>

            <Col md={9} className='p-0'>
            <p className={styles.pms_info_data}>
            Here the note for remark, We can add note for project.
            </p>
            </Col>
         </Row>
         </Col>

         <Col lg={6} className={styles.pms_inf_main_col_right}>
         <Row className={styles.pms_info_row}>
            <Col lg={4} md={3} className='p-0'>
            <p className={styles.pms_info_title}>
            Attachment
            </p>
            </Col>

            <Col lg={8} md={9} className='p-0'>
           <ul className={styles.pms_info_ul}>
            <li className={styles.pms_info_data}>
            https://www.svgrepo.com/vectors/attachment/
            </li>

            <li className={styles.pms_info_data}>
            https://www.svgrepo.com/vectors/attachment/
            </li>

            <li className={styles.pms_info_data}>
            https://www.svgrepo.com/vectors/attachment/
            </li>
           </ul>
            </Col>
         </Row>

         <Row className={styles.pms_info_row}>
            <Col lg={4} md={3} className='p-0'>
            <p className={styles.pms_info_title}>
            Description
            </p>
            </Col>

            <Col lg={8} md={9} className='p-0'>
           <p className={styles.pms_info_data}>
           Here the note for remark, We can add note for project. Here the note for remark, We can add note for project. We can add note for project.
           </p>
            </Col>
         </Row>
         </Col>
       </Row>
      </div>
      {/* End of Information */}
    </>
  )
}

export default ListPMS
