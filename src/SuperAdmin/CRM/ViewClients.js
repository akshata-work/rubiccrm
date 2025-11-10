import React, { useEffect, useRef, useState, lazy } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';

import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddStatusCRM } from '../../CommonData/AddStatusCRM';
import { useReactToPrint } from 'react-to-print';
import Loader from '../../CommonComponents/Loader';
import ExportLayout from './ExportLayout/ExportLayout';
import useGetSources from '../../CustomHooks/useGetSources';
import MessageToast from '../CommonComponent/MessageToast';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import AssignToModal from './ListActionModal/AssignToModal';
import UpdateStatusModal from './ListActionModal/UpdateStatusModal';
import { format } from 'date-fns';
const Archieve = lazy(() => import('./Archieve'));

function ViewClients() {

  const [clients, setClients] = useState([])
  const [originalClientData, setOriginalClientData] = useState([]) // kept for export compatibility
  const [page_id, setPage_id] = useState(1)
  const [page_size, setPage_size] = useState(20) // NEW: page size
  const [total_pages, setTotal_pages] = useState(1)
  const [total_count, setTotal_count] = useState(0) // NEW: total rows
  const [loading, setLoading] = useState(false)
  const [archive_modal, setArchive_modal] = useState(false)
  const [updateStatusModal, setUpdateStatusModal] = useState(false)

  //Token
  const auth_token = useSelector((state) => state.crm_authData.token)

  // Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const handleSort = (column) => {
    const sorted = GetTableSortColumn(clients, column, sortConfig, setSortConfig)
    setClients(sorted)
  }

  // Navigate
  const navigate = useNavigate()
  const lead_detail_fun = (id) => {
    navigate('/cilent-details', { // keeping your existing route (typo preserved)
      state: { client_id: id }
    })
  }

  // Search (server-side)
  const [search_val, setSearch_val] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('') // NEW

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search_val.trim()), 400)
    return () => clearTimeout(t)
  }, [search_val])

  const onHandle_fun = (e) => {
    const v = e.target.value
    setSearch_val(v)
    setPage_id(1) // reset page on new query
  }

  const onkey_down = (e) => {
    if (e.key === 'Enter') setDebouncedSearch(search_val.trim())
  }

  // Filters
  const status_arr = AddStatusCRM
  const [formData, setFormData] = useState({ assigned_to: '', status: '' })
  const [filters, setFilters] = useState({})

  const handle_change = async (e) => {
    const { name, value } = e.target
    const updateFilters = { ...filters, [name]: value }
    setFilters(updateFilters)
    setFormData(prev => ({ ...prev, [name]: value }))
    setPage_id(1) // reset page on any filter change
  }

  // Fetch list (SERVER-SIDE)
  useEffect(() => {
    get_client_list()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page_id, page_size, debouncedSearch, archive_modal, updateStatusModal, filters])

  const get_client_list = async () => {
    try {
      setLoading(false)
      const qs = new URLSearchParams({
        page_id: String(page_id),
        page_size: String(page_size),
        search: debouncedSearch || '',
        ...filters, // status, assigned_to (optional)
      }).toString()

      const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/list?${qs}`, {
        method: 'GET',
        headers: { 'x-auth-token': auth_token }
      })

      const res_data = await response.json()

      if (res_data.status === '1') {
        const data = (res_data.clients || [])
          .filter(val => val.status === 1)
          .map(val => ({
            ...val,
            status_name: val.status === 1 ? 'Active' : 'In Active',
            created_date_format: val.created_date ? format(new Date(val.created_date), 'dd-MM-yyyy') : '-'
          }))

        setClients(data)
        setOriginalClientData(data)   // still used by CSV/PDF export
        setTotal_pages(res_data.total_pages || 1)
        setTotal_count(res_data.total_count || data.length)
        setLoading(true)
      } else {
        setClients([])
        setOriginalClientData([])
        setTotal_pages(1)
        setTotal_count(0)
        setLoading(true)
      }
    } catch (error) {
      console.error('API error:', error)
      setClients([])
      setOriginalClientData([])
      setTotal_pages(1)
      setTotal_count(0)
      setLoading(true)
    }
  }

  // Clear
  const no_filter_fun = () => {
    setSearch_val('')
    setDebouncedSearch('')
    setPage_id(1)
    setFormData({ assigned_to: '', status: '' })
    setFilters({})
  }

  // Delete Lead (archive)
  const [toast_show, setToast_show] = useState(false)
  const [api_del_msg, setApi_del_msg] = useState('')
  const [color, setColor] = useState('')
  const [client_id, setClient_id] = useState()
  const delete_lead = async (id) => {
    setClient_id(id)
    setArchive_modal(true)
  }

  // Export
  const contentRef = useRef(null)
  const export_client_tbl = useReactToPrint({
    contentRef: contentRef,
    documentTitle: 'Client List'
  })

  // Service
  const service_pg = (id) => {
    navigate('/services', { state: { clientId: id } })
  }

  // CSV (unchanged except it uses current `clients` state)
  const source_arr = useGetSources()
  const getSource = (id) => {
    if (source_arr.length !== 0) {
      const result = source_arr.filter((val) => val.id === parseInt(id))
      if (result.length !== 0) return result[0].source_name
      else return ''
    }
  }

  const headers = [
    { label: 'Company Name', key: 'company_name' },
    { label: 'Industry', key: 'industry_name' },
    { label: 'Website Url', key: 'website_url' },
    { label: 'Email', key: 'email' },
    { label: 'Mobile No', key: 'mobile_no' },
    { label: 'Phone No', key: 'phone_no' },
    { label: 'No. of Employees', key: 'no_of_employees' },
    { label: 'Annual Revenue', key: 'annual_revenue' },
    { label: 'GST No.', key: 'gst_no' },
    { label: 'Source', key: 'source' },
    { label: 'Referred By', key: 'referred_by' },
    { label: 'Services', key: 'services' },
    { label: 'Street', key: 'street' },
    { label: 'Country', key: 'country_name' },
    { label: 'State', key: 'state_name' },
    { label: 'City', key: 'city' },
    { label: 'Pincode', key: 'pincode' },
    { label: 'Status', key: 'status_name' },
  ]

  const downloadCSV = () => {
    if (clients.length === 0) return
    let csvContent = ''
    csvContent += headers.map(h => `"${h.label}"`).join(',') + '\n'
    clients.forEach(item => {
      const row = headers.map(header => {
        if (header.key === 'services') {
          return `"${(item.services || []).map(s => s.service_name).join(', ')}"`
        } else if (header.key === 'source') {
          if (item.source !== 'undefined' && item.source !== null) {
            const name = getSource(item.source)
            return `"${name ?? ''}"`
          }
        }
        const value = item[header.key]
        return `"${value == null ? '' : value}"`
      })
      csvContent += row.join(',') + '\n'
    })
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'Clients List.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // List of users
  const [user, setUser] = useState([])
  useEffect(() => {
    getUser()
  }, [])

  const getUser = async () => {
    try {
      const res_data = await GetUserList(auth_token)
      if (res_data.status === '1') setUser(res_data.data)
      else setUser([])
    } catch (error) {
      console.error('API error:', error)
      setUser([])
    }
  }

  const [num_id, setNum_id] = useState()
  const get_num = (index) => {
    if (num_id !== index) setNum_id(index)
    else setNum_id()
  }

  // Assign to / Update status
  const [assignToModal, setAssignToModal] = useState(false)
  const assign_to = (id) => {
    setClient_id(id)
    setAssignToModal(true)
  }
  const update_status = (id) => {
    setClient_id(id)
    setUpdateStatusModal(true)
  }
  const edit_fun = (id) => {
    navigate('/edit-client', { state: { edit_id_val: id } })
  }

  // Helpers for pagination tooltip
  const startIdx = total_count === 0 ? 0 : (page_id - 1) * page_size + 1
  const endIdx = Math.min(page_id * page_size, total_count)

  return (
    <>
      {
        loading ?
          <>
            {/* Top Bar */}
            <div className={styles.top_bar_main_div}>
              {/* Search + Filters */}
              <div className={`${styles.topbar_search_list} ${styles.lead_topbar_search_list}`}>
                <InputGroup className={styles.top_search_bar}>
                  <InputGroup.Text>
                    <IoSearch style={{ color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80' }} />
                  </InputGroup.Text>
                  <Form.Control
                    name='search_val'
                    value={search_val}
                    onChange={onHandle_fun}
                    onKeyDown={onkey_down}
                    style={{ color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80' }}
                    placeholder="Search Client"
                  />
                </InputGroup>

                {/* Filters */}
                <div className={styles.lead_tbl_filter_content}>
                
                  <button className={styles.no_filter_option} onClick={no_filter_fun}>Clear</button>
                </div>
              </div>

              {/* Export + Add */}
              <div className={styles.topbar_filt_add_action_div}>
                <div className={`${styles.topbar_filt_add_div} ${styles.crm_topbar_filt_add_div}`}>
                  {/* Export */}
                  <div>
                    <Dropdown align="end">
                      <Dropdown.Toggle className={styles.list_drp}
                        style={{ pointerEvents: clients.length !== 0 ? 'auto' : 'none' }}>
                        Export As
                      </Dropdown.Toggle>
                      <Dropdown.Menu className={styles.list_drp_menu}>
                        <Dropdown.Item onClick={downloadCSV}>CSV</Dropdown.Item>
                        <Dropdown.Item onClick={export_client_tbl}>PDF</Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  {/* Add New Client */}
                  <div>
                    <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={() => navigate('/add-client')}>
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
                clients.length !== 0 ?
                  <>
                    <Table className={styles.list_main_table} responsive>
                      <thead>
                        <tr>
                          <th></th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Client <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('company_name')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')} />
                              </div>
                            </div>
                          </th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry_name')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry_name')} />
                              </div>
                            </div>
                          </th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Mobile No. <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile_no')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile_no')} />
                              </div>
                            </div>
                          </th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Current Revenue <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('current_revenue')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('current_revenue')} />
                              </div>
                            </div>
                          </th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('created_date_format')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('created_date_format')} />
                              </div>
                            </div>
                          </th>
                          <th>
                            <div className='d-flex gap-2 align-items-center'>
                              Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status_name')} />
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status_name')} />
                              </div>
                            </div>
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.map((val, index) => (
                          <tr key={index}>
                            <td>{(page_id - 1) * page_size + index + 1}</td>
                            <td>
                              <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(val.id)}>
                                {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : '-'}
                              </div>
                            </td>
                            <td>{val.industry_name ?? '-'}</td>
                            <td>
                              {val.mobile_no
                                ? <span onClick={() => get_num(index)} style={{ cursor: 'pointer' }}>
                                  {num_id === index ? val.mobile_no : '**********'}
                                </span>
                                : '-'}
                            </td>
                            <td>{val.current_revenue ? `₹ ${val.current_revenue}` : '-'}</td>
                            <td>{val.created_date_format}</td>
                            <td style={{ color: val.status === 1 ? 'green' : '#dc3545' }}>
                              {val.status_name ?? '-'}
                            </td>
                            <td>
                              <Dropdown align="end">
                                <Dropdown.Toggle className={styles.list_drp}>Action</Dropdown.Toggle>
                                <Dropdown.Menu className={styles.list_drp_menu}>
                                  <Dropdown.Item onClick={() => service_pg(val.id)}>Add Service</Dropdown.Item>
                                  <Dropdown.Item onClick={() => assign_to(val.id)}>Assigned To</Dropdown.Item>
                                  <Dropdown.Item onClick={() => update_status(val.id)}>Update Status</Dropdown.Item>
                                  <Dropdown.Item onClick={() => edit_fun(val.id)}>Edit Profile</Dropdown.Item>
                                  <Dropdown.Item onClick={() => delete_lead(val.id)}>Delete</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>

                    {/* Pagination */}
                    <div className='d-flex gap-3 align-items-center mb-3 flex-wrap'>
                      <div className='d-flex align-items-center gap-2'>
                        <Form.Label className={styles.top_pag_drp_label}>Per page</Form.Label>
                        <FormSelect
                          className={styles.top_pag_drp}
                          value={page_size}
                          onChange={(e) => { setPage_size(parseInt(e.target.value, 10)); setPage_id(1); }}
                        >
                          {[10, 20, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
                        </FormSelect>
                      </div>

                      <div className='d-flex align-items-center gap-2'>
                        <Form.Label className={styles.top_pag_drp_label}>Page</Form.Label>
                        <FormSelect
                          name='page_num'
                          className={styles.top_pag_drp}
                          value={page_id}
                          onChange={(e) => setPage_id(parseInt(e.target.value, 10))}
                        >
                          {
                            total_pages > 0 &&
                            Array.from({ length: total_pages }, (_, i) => i + 1).map((val, index) =>
                              <option value={val} key={index}>{val}</option>
                            )
                          }
                        </FormSelect>
                        <span className={styles.top_pag_remain_val}>
                          {startIdx}-{endIdx} of <span>{total_count}</span>
                        </span>
                      </div>
                    </div>
                  </>
                  :
                  <NoDataFound />
              }
            </div>

            {/* Modals */}
            {
              assignToModal &&
              <AssignToModal
                show={assign_to}
                onHide={() => setAssignToModal(false)}
                client_id={client_id}
                setApi_del_msg={setApi_del_msg}
                setToast_show={setToast_show}
                setColor={setColor}
              />
            }
            {
              updateStatusModal &&
              <UpdateStatusModal
                show={updateStatusModal}
                onHide={() => setUpdateStatusModal(false)}
                client_id={client_id}
                setApi_del_msg={setApi_del_msg}
                setToast_show={setToast_show}
                setColor={setColor}
              />
            }
            {
              archive_modal &&
              <Archieve
                show={archive_modal}
                onHide={() => setArchive_modal(false)}
                client_id={client_id}
                setApi_del_msg={setApi_del_msg}
                setToast_show={setToast_show}
                setColor={setColor}
              />
            }

            {
              toast_show &&
              <MessageToast
                show={toast_show}
                setShow={setToast_show}
                api_msg={api_del_msg}
                color={color}
              />
            }

            {/* Export */}
            <div className={styles.print_content} ref={contentRef}>
              <ExportLayout clients={clients} />
            </div>
          </>
          :
          <Loader />
      }
    </>
  )
}

export default ViewClients
