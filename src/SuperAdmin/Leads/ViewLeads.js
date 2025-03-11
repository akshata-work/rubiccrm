import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/Leads/ViewLeads.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";

function ViewLeads() {
    const leads = [
        { id: 1, name: 'Neeraj Shah', status: 'Closed', industry: 'Hotel', owner: 'Sachin Patil', remark: 'Sachin Patil' },
        { id: 2, name: 'John Doe', status: 'Open', industry: 'IT', owner: 'Jane Smith', remark: 'Jane Smith' },
    ];
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const handleHeaderCheckbox = () => {
        if (selectAll) {
            setSelectedRows([]);  // Uncheck all rows
        } else {
            setSelectedRows(leads.map((lead,index) => index)); // Check all rows
        }
        setSelectAll(!selectAll);
    };

    const handleRowCheckbox = (id) => {
        setSelectedRows([id]);//adding it to the array
        setSelectAll(false);  // Uncheck header checkbox
    };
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
         <div className={styles.topbar_filt_add_action_div}>
            <div className={styles.topbar_filt_add_div}>
            {/* Filter */}
            <div>
                <button className='tbl_filter_btn'>
                         <PiSlidersHorizontal/> Filter
                </button>
            </div>

            {/* Add New Lead */}
            <div>
                <button className='tbl_add_btn'>
                 <FaPlus/> Add New Lead
                </button>
            </div>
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
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox}
                        />
                    </th>
                    <th>Lead Name</th>
                    <th>Status</th>
                    <th>Industry</th>
                    <th>Lead Owner</th>
                    <th>Remark</th>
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
                                onChange={() => handleRowCheckbox(index)}
                            />
                        </td>
                        <td>{lead.name}</td>
                        <td>
                            <div
                                className={styles.list_status_div}
                                style={{ backgroundColor: '#AEE5AE54' }}
                            >
                                {lead.status}
                            </div>
                        </td>
                        <td>{lead.industry}</td>
                        <td>{lead.owner}</td>
                        <td>{lead.remark}</td>
                        <td>
                            <FormSelect className={styles.list_drp}>
                                <option value='action'>Action</option>
                                <option value='add'>Add</option>
                            </FormSelect>
                        </td>
                    </tr>
                ))}
            </tbody>
    </Table>
      </div>
      {/* End of List */}
    </>
  )
}

export default ViewLeads
