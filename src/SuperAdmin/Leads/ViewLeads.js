import React, { useEffect, useRef, useState } from 'react';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

// Css
import styles from "../styles/CommonCSS/TableTopBar.module.css";

// Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { MdOutlineAssignmentInd } from "react-icons/md";

// Charts
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Redux
import { useSelector } from 'react-redux';

// Common
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../CommonComponent/NoDataFound';
import Loader from '../../CommonComponents/Loader';
import MessageToast from '../CommonComponent/MessageToast';

// Data hooks
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import useGetSources from '../../CustomHooks/useGetSources';
import useLeadStatus from '../../CustomHooks/useLeadStatus';
import useGetDoughnutService from './useGetDoughnutService';
import useGetDoughnutStatus from './useGetDoughnutStatus';
import useGetDoughnutSource from './useGetDoughnutSource';
import useGetDoughnutIndustry from './useGetDoughnutIndustry';

// Modals
import MainUpdateStatusModal from './UpdateStatusModal/MainUpdateStatusModal';
import ReallocationModal from './ReallocationModal/ReallocationModal';

// Misc utils
import { useReactToPrint } from 'react-to-print';
import ExportLayout from './ExportLayout/ExportLayout';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import { GetTotalRevenue } from './GetTotalRevenue';

// Date
import { endOfMonth, format, startOfMonth } from 'date-fns';
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

ChartJS.register(ArcElement, Tooltip, Legend);

function ViewLeads() {
  // -------------------- STATE --------------------
  const [leadsData, setLeadsData] = useState([]);
  const [total_pages, setTotal_pages] = useState(0);
  const [loading, setLoading] = useState(false);

  const [page_id, setPage_id] = useState(1);
  const [search_val, setSearch_val] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({ source: '', industry: '', sales: '', status: '' });

  const [status_update_check, setStatus_update_check] = useState(false);
  const [reallocateLead_modal, setReallocateLead_modal] = useState(false);

  const [dateRange, setDateRange] = useState({
    start: startOfMonth(new Date()),
    end: endOfMonth(new Date()),
  });

  const auth_token = useSelector((state) => state.crm_authData.token);
  const reg_id = useSelector((state) => state.crm_authData.reg_id);
  const navigate = useNavigate();

  // dropdown data
  const source_arr = useGetSources();
  const industry_arr = useGetIndustries();
  const lead_status = useLeadStatus();

  // users (Handled By)
  const [user, setUser] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const res = await GetUserList(auth_token);
        setUser(res.status === '1' ? res.data : []);
      } catch (e) {
        console.error(e);
        setUser([]);
      }
    })();
  }, [auth_token]);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search_val.trim()), 400);
    return () => clearTimeout(t);
  }, [search_val]);

  // -------------------- HELPERS --------------------
  const get_assigned_to_name = (user_id) => {
    const u = user.find((v) => v.id === Number(user_id));
    return u ? `${u.first_name} ${u.last_name}` : '';
  };

 // build the API url
const buildListUrl = ({ page = 1, useFilters = true }) => {
  const params = new URLSearchParams();
  params.set('id', reg_id);
  params.set('page_id', String(page));

  if (debouncedSearch) {
    // when searching, DO NOT send date range
    params.set('search', debouncedSearch);
  } else {
    // only add dates if not searching
    if (dateRange.start && dateRange.end) {
      params.set('from_date', format(new Date(dateRange.start), 'yyyy-MM-dd'));
      params.set('to_date', format(new Date(dateRange.end), 'yyyy-MM-dd'));
    }
  }

  if (useFilters) {
    if (filters.source) params.set('source', filters.source);
    if (filters.industry) params.set('industry', filters.industry);
    if (filters.sales) params.set('sales', filters.sales);
    if (filters.status) params.set('status', filters.status);
  }

  return `${process.env.REACT_APP_BASE_URL}leads/list/?${params.toString()}`;
};

  const fetchLeads = async (page = page_id) => {
    try {
      setLoading(false);
      const url = buildListUrl({ page, useFilters: true });
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': auth_token,
        },
      });
      const data = await res.json();
      if (data.status === '1') {
        const rows = (data.leads || []).map((val) => ({
          ...val,
          created_date: val.created ? format(new Date(val.created), 'dd-MM-yyyy') : '-',
          closure_date: val.estimated_closure_date ? format(new Date(val.estimated_closure_date), 'dd-MM-yyyy') : '-',
          assigned_to_format: val.assigned_to ? get_assigned_to_name(val.assigned_to) : '-',
          total_est_revenue:
            val.estimated_revenue || val.estimated_revenue_annually || val.estimated_revenue_monthly
              ? GetTotalRevenue(
                  val.estimated_revenue,
                  val.estimated_revenue_annually,
                  val.estimated_revenue_monthly
                )
              : '-',
        }));
        setLeadsData(rows);
        setTotal_pages(data.total_pages || 0);
      } else {
        setLeadsData([]);
        setTotal_pages(0);
      }
      setLoading(true);
    } catch (e) {
      console.error('API error:', e);
      setLeadsData([]);
      setTotal_pages(0);
      setLoading(true);
    }
  };

  // initial + reactive fetch
  useEffect(() => {
    setStatus_update_check(false);
    fetchLeads(1); // always reset to first page when deps change
    setPage_id(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, filters.source, filters.industry, filters.sales, filters.status, dateRange.start, dateRange.end, reallocateLead_modal]);

  // page change fetch
  useEffect(() => {
    if (page_id !== 1) fetchLeads(page_id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page_id]);

  // -------------------- SORT --------------------
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const handleSort = (column) => {
    const sorted = GetTableSortColumn([...leadsData], column, sortConfig, setSortConfig);
    setLeadsData(sorted);
  };

  // -------------------- SEARCH --------------------
  const onSearchChange = (e) => {
    setSearch_val(e.target.value);
  };
  const onSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      setDebouncedSearch(search_val.trim());
    }
  };

  // -------------------- FILTERS --------------------
  const onFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ source: '', industry: '', sales: '', status: '' });
    setSearch_val('');
    setDebouncedSearch('');
    setDateRange({
      start: startOfMonth(new Date()),
      end: endOfMonth(new Date()),
    });
    setPage_id(1);
    fetchLeads(1);
  };

  // -------------------- CHARTS --------------------
  const doughnutLabel = {
    id: 'doughnutLabel',
    afterDatasetsDraw(chart) {
      if (!chart.getDatasetMeta(0).data.length) return;
      const { ctx } = chart;
      const centerX = chart.getDatasetMeta(0).data[0].x;
      const centerY = chart.getDatasetMeta(0).data[0].y;
      const mainText = chart.config.options.customText?.main || '';
      const subText = chart.config.options.customText?.sub || '0';

      ctx.save();
      ctx.font = '500 18px "Inter", sans-serif';
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(subText, centerX, centerY - 8);

      ctx.font = '300 14px "Inter", sans-serif';
      ctx.fillText(mainText, centerX, centerY + 8);
    },
  };

  const makeDoughnutOptions = (tooltipId, customText) => ({
    responsive: true,
    interaction: { mode: 'index', intersect: true },
    customText,
    plugins: { legend: { display: false } },
    cutout: '80%',
  });

  // Industry
  const industry_doughnut_arr = useGetDoughnutIndustry(
    format(new Date(dateRange.start), 'yyyy-MM-dd'),
    format(new Date(dateRange.end), 'yyyy-MM-dd')
  );
  const indData = industry_doughnut_arr?.status === '1' ? industry_doughnut_arr.breakdown : [];
  const indTotal = industry_doughnut_arr?.status === '1' ? industry_doughnut_arr.total : 0;
  const indSafe = indData.length && indData.some((d) => d.value > 0) ? indData : [{ label: 'No Data', value: 1, color: '#e0e0e0' }];
  const chartIndustry = {
    labels: indSafe.map((x) => x.label),
    datasets: [{ data: indSafe.map((x) => x.value), backgroundColor: indSafe.map((x) => x.color), hoverBackgroundColor: indSafe.map((x) => x.color) }],
    customText: { main: 'Industry', sub: indTotal || 0 },
  };
  const optIndustry = makeDoughnutOptions('chart-tooltip-doughnut-1', { main: 'Industry', sub: indTotal || 0 });

  // Service
  const service_doughnut_arr = useGetDoughnutService(
    format(new Date(dateRange.start), 'yyyy-MM-dd'),
    format(new Date(dateRange.end), 'yyyy-MM-dd')
  );
  const srvData = service_doughnut_arr?.status === '1' ? service_doughnut_arr.breakdown : [];
  const srvTotal = service_doughnut_arr?.status === '1' ? service_doughnut_arr.total : 0;
  const srvSafe = srvData.length && srvData.some((d) => d.value > 0) ? srvData : [{ label: 'No Data', value: 1, color: '#e0e0e0' }];
  const chartService = {
    labels: srvSafe.map((x) => x.label),
    datasets: [{ data: srvSafe.map((x) => x.value), backgroundColor: srvSafe.map((x) => x.color), hoverBackgroundColor: srvSafe.map((x) => x.color) }],
    customText: { main: 'Service', sub: srvTotal || 0 },
  };
  const optService = makeDoughnutOptions('chart-tooltip-doughnut-2', { main: 'Service', sub: srvTotal || 0 });

  // Status
  const status_doughnut_arr = useGetDoughnutStatus(
    format(new Date(dateRange.start), 'yyyy-MM-dd'),
    format(new Date(dateRange.end), 'yyyy-MM-dd')
  );
  const stData = status_doughnut_arr?.status === '1' ? status_doughnut_arr.breakdown : [];
  const stTotal = status_doughnut_arr?.status === '1' ? status_doughnut_arr.total : 0;
  const stSafe = stData.length && stData.some((d) => d.value > 0) ? stData : [{ label: 'No Data', value: 1, color: '#e0e0e0' }];
  const chartStatus = {
    labels: stSafe.map((x) => x.label),
    datasets: [{ data: stSafe.map((x) => x.value), backgroundColor: stSafe.map((x) => x.color), hoverBackgroundColor: stSafe.map((x) => x.color) }],
    customText: { main: 'Status', sub: stTotal || 0 },
  };
  const optStatus = makeDoughnutOptions('chart-tooltip-doughnut-3', { main: 'Status', sub: stTotal || 0 });

  // Source
  const source_doughnut_arr = useGetDoughnutSource(
    format(new Date(dateRange.start), 'yyyy-MM-dd'),
    format(new Date(dateRange.end), 'yyyy-MM-dd')
  );
  const srcData = source_doughnut_arr?.status === '1' ? source_doughnut_arr.breakdown : [];
  const srcTotal = source_doughnut_arr?.status === '1' ? source_doughnut_arr.total : 0;
  const srcSafe = srcData.length && srcData.some((d) => d.value > 0) ? srcData : [{ label: 'No Data', value: 1, color: '#e0e0e0' }];
  const chartSource = {
    labels: srcSafe.map((x) => x.label),
    datasets: [{ data: srcSafe.map((x) => x.value), backgroundColor: srcSafe.map((x) => x.color), hoverBackgroundColor: srcSafe.map((x) => x.color) }],
    customText: { main: 'Source', sub: srcTotal || 0 },
  };
  const optSource = makeDoughnutOptions('chart-tooltip-doughnut-4', { main: 'Source', sub: srcTotal || 0 });

  // -------------------- ACTIONS / MODALS --------------------
  const [update_status_modal, setUpdate_status_modal] = useState(false);
  const [update_status_id, setUpdate_status_id] = useState('');
  const [lead_id, setLead_id] = useState();
  const [est_closure_date, setEst_closure_date] = useState();

  const open_update_modal = (status_id, lead_id_val, est_date) => {
    setLead_id(lead_id_val);
    setUpdate_status_id(status_id);
    setEst_closure_date(est_date || '');
    setUpdate_status_modal(true);
  };

  const lead_detail_fun = (id) => {
    navigate('/lead-details', { state: { lead_id: id } });
  };

  const convert_client = (id) => {
    navigate('/add-client', { state: { leadId: id } });
  };

  // Export (PDF / CSV)
  const contentRef = useRef(null);
  const export_tbl = useReactToPrint({ contentRef, documentTitle: 'Leads List' });

  const csvHeaders = [
    { label: 'Created Date', key: 'created_date' },
    { label: 'Lead Name', key: 'full_name' },
    { label: 'Company Name', key: 'company_name' },
    { label: 'Handled By', key: 'assigned_to_format' },
    { label: 'Status', key: 'status' },
    { label: 'Estimated Closure Date', key: 'closure_date' },
    { label: 'Estimated Revenue', key: 'total_est_revenue' },
  ];
  const downloadCSV = () => {
    if (leadsData.length === 0) return;
    let csv = csvHeaders.map((h) => `"${h.label}"`).join(',') + '\n';
    for (const row of leadsData) {
      csv += csvHeaders.map((h) => `"${row[h.key] ?? ''}"`).join(',') + '\n';
    }
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.setAttribute('download', 'Leads List.csv');
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };

  // toast
  const [toast_show, setToast_show] = useState(false);
  const [api_del_msg, setApi_del_msg] = useState('');
  const [color, setColor] = useState('');

  const reallocate_lead = (id) => {
    setLead_id(id);
    setReallocateLead_modal(true);
  };

  // date picker
  const handleDateApply = (event, picker) => {
    setDateRange({ start: picker.startDate, end: picker.endDate });
  };

  // pagination
  const handle_pagination_change = (e) => setPage_id(Number(e.target.value));

  // -------------------- RENDER --------------------
  return (
    <>
      {loading ? (
        <>
          {/* Charts + Date range */}
          <div className={styles.chart_date_range_main_div}>
            <div className={styles.date_range_main_div}>
              <DateRangePicker onApply={handleDateApply} initialSettings={{ startDate: new Date(), endDate: new Date() }}>
                <div className='dash_date_range_main_div'>
                  <Form.Control
                    type="text"
                    className='dash_date'
                    placeholder='Select Date Range'
                    value={`${format(dateRange.start, 'dd MMMM yyyy')} to ${format(dateRange.end, 'dd MMMM yyyy')}`}
                    readOnly
                  />
                  <FaCalendarAlt className='dash_cal_icon' />
                </div>
              </DateRangePicker>
            </div>

            <div className={styles.chart_main_div}>
              <div>
                <Doughnut data={chartIndustry} options={optIndustry} plugins={[doughnutLabel]} className={styles.view_lead_chart} />
                <p className={styles.view_lead_chart_title}>Industry</p>
              </div>
              <div>
                <Doughnut data={chartService} options={optService} plugins={[doughnutLabel]} className={styles.view_lead_chart} />
                <p className={styles.view_lead_chart_title}>Service</p>
              </div>
              <div>
                <Doughnut data={chartStatus} options={optStatus} plugins={[doughnutLabel]} className={styles.view_lead_chart} />
                <p className={styles.view_lead_chart_title}>Status</p>
              </div>
              <div>
                <Doughnut data={chartSource} options={optSource} plugins={[doughnutLabel]} className={styles.view_lead_chart} />
                <p className={styles.view_lead_chart_title}>Source</p>
              </div>
            </div>
          </div>

          {/* Top Bar */}
          <div className={styles.top_bar_main_div}>
            <div className={`${styles.topbar_search_list} ${styles.lead_topbar_search_list}`}>
              <InputGroup className={styles.top_search_bar}>
                <InputGroup.Text>
                  <IoSearch style={{ color: search_val ? '#4F4F4F' : '#2A2A3C80' }} />
                </InputGroup.Text>
                <Form.Control
                  placeholder="Search Leads"
                  value={search_val}
                  onChange={onSearchChange}
                  onKeyDown={onSearchKeyDown}
                  style={{ color: search_val ? '#4F4F4F' : '#2A2A3C80' }}
                />
              </InputGroup>

              {/* Filters */}
              <div className={styles.lead_tbl_filter_content}>
                {/* Source */}
                <Form.Group>
                  <Form.Select
                    name='source'
                    className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                    value={filters.source}
                    onChange={onFilterChange}
                    style={{ color: filters.source ? '#000000' : '#CBCBCB' }}
                  >
                    <option value=''>Select Source</option>
                    {source_arr.length
                      ? source_arr.map((v) => <option key={v.id} value={v.id}>{v.source_name}</option>)
                      : <option value='' disabled>0 Data</option>}
                  </Form.Select>
                </Form.Group>

                {/* Industry */}
                <Form.Group>
                  <Form.Select
                    name='industry'
                    className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                    value={filters.industry}
                    onChange={onFilterChange}
                    style={{ color: filters.industry ? '#000000' : '#CBCBCB' }}
                  >
                    <option value=''>Select Industry</option>
                    {industry_arr.length
                      ? industry_arr.filter((x) => (x.status ? x.status !== 0 : true)).map((v) => (
                        <option key={v.id} value={v.id}>{v.industry_name}</option>
                      ))
                      : <option value='' disabled>0 Data</option>}
                  </Form.Select>
                </Form.Group>

                {/* Handled By */}
                <Form.Group>
                  <Form.Select
                    name='sales'
                    className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                    value={filters.sales}
                    onChange={onFilterChange}
                    style={{ color: filters.sales ? '#000000' : '#CBCBCB' }}
                  >
                    <option value=''>Select Handled By</option>
                    {user.length
                      ? user.map((u) => <option key={u.id} value={u.id}>{u.first_name} {u.last_name}</option>)
                      : <option value='' disabled>0 Data</option>}
                  </Form.Select>
                </Form.Group>

                {/* Status */}
                <Form.Group>
                  <Form.Select
                    name='status'
                    className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                    value={filters.status}
                    onChange={onFilterChange}
                    style={{ color: filters.status ? '#000000' : '#CBCBCB' }}
                  >
                    <option value=''>Select Status</option>
                    {lead_status.length
                      ? lead_status.map((v) => <option key={v.id} value={v.id}>{v.status_name}</option>)
                      : <option value='' disabled>0 Data</option>}
                  </Form.Select>
                </Form.Group>

                {/* Clear */}
                <button className={styles.no_filter_option} onClick={clearFilters}>
                  Clear
                </button>
              </div>
            </div>

            {/* Export + Add */}
            <div className={`${styles.topbar_filt_add_action_div} ${styles.lead_topbar_filt_add_action_div}`}>
              <div className={`${styles.topbar_filt_add_div} ${styles.lead_topbar_filt_add_div}`}>
                <div>
                  <Dropdown align="end">
                    <Dropdown.Toggle className={styles.list_drp} style={{ pointerEvents: leadsData.length ? 'auto' : 'none' }}>
                      Export As
                    </Dropdown.Toggle>
                    <Dropdown.Menu className={styles.list_drp_menu}>
                      <Dropdown.Item onClick={downloadCSV}>CSV</Dropdown.Item>
                      <Dropdown.Item onClick={export_tbl}>PDF</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>

                <div>
                  <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={() => navigate('/add-lead')}>
                    + Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* List */}
          <div className={styles.list_main_div}>
            {leadsData.length ? (
              <>
                <Table className={styles.list_main_table} responsive>
                  <thead>
                    <tr>
                      <th></th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Date
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('created_date')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('created_date')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Lead Name
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('full_name')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('full_name')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Company
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('company_name')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Status
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Handled By
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('assigned_to_format')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('assigned_to_format')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Closure Date
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('closure_date')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('closure_date')} />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className='d-flex gap-2 align-items-center'>
                          Est. Revenue
                          <div className='d-flex gap-0 flex-column'>
                            <FaAngleUp className={styles.list_angle} onClick={() => handleSort('total_est_revenue')} />
                            <FaAngleDown className={styles.list_angle} onClick={() => handleSort('total_est_revenue')} />
                          </div>
                        </div>
                      </th>
                      <th></th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    {leadsData.map((lead, index) => (
                      <tr key={lead.lead_id ?? index}>
                        <td>{(page_id - 1) * 40 + (index + 1)}</td>
                        <td>{lead.created_date !== '-' ? <div className={styles.list_status_div}>{lead.created_date}</div> : '-'}</td>
                        <td>
                          <div
                            className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`}
                            onClick={() => lead_detail_fun(lead.lead_id)}
                          >
                            <p>{lead.full_name ?? '-'}</p>
                          </div>
                        </td>
                        <td><div className={styles.list_info_img_div}><p>{lead.company_name ?? '-'}</p></div></td>
                        <td style={{ color: lead.color_code }}>{lead.status ?? '-'}</td>
                        <td>{lead.assigned_to_format || '-'}</td>
                        <td>
                          {lead.closure_date !== '-' ? (
                            <div className={styles.list_status_div} style={GetDate7or15DaysDiff(lead.closure_date)}>
                              {lead.closure_date}
                            </div>
                          ) : '-'}
                        </td>
                        <td>{lead.total_est_revenue !== '-' ? `₹${lead.total_est_revenue}` : '-'}</td>

                        <td>
                          {lead.lead_status_id !== 6 ? (
                            <Dropdown align="end">
                              <Dropdown.Toggle className={`${styles.list_drp} ${styles.leads_list_drp}`}>Update Status</Dropdown.Toggle>
                              <Dropdown.Menu className={styles.list_drp_menu}>
                                {lead_status.length > 0 &&
                                  lead_status.filter((v) => v.id !== 1).map((v) => (
                                    <Dropdown.Item
                                      key={v.id}
                                      onClick={() => open_update_modal(v.id, lead.lead_id, lead.estimated_closure_date)}
                                    >
                                      {v.status_name}
                                    </Dropdown.Item>
                                  ))}
                              </Dropdown.Menu>
                            </Dropdown>
                          ) : (
                            <>
                              {lead.lead_status_id === 6 && !lead.client_id && (
                                <button
                                  className={`${styles.list_drp} ${styles.leads_list_drp}`}
                                  onClick={() => convert_client(lead.lead_id)}
                                >
                                  Convert into Client
                                </button>
                              )}
                            </>
                          )}
                        </td>

                        <td>
                          <div className='action_view_edit_del_div' onClick={() => reallocate_lead(lead.lead_id)}>
                            <MdOutlineAssignmentInd />
                            <div className='action_text_div'>Reallocation</div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                {/* Pagination */}
                <div className='d-flex gap-2 align-items-center mb-3'>
                  <Form.Group className='d-flex align-items-center gap-2'>
                    <Form.Label className={styles.top_pag_drp_label}>Showing</Form.Label>
                    <FormSelect
                      name='page_num'
                      className={styles.top_pag_drp}
                      value={page_id}
                      onChange={handle_pagination_change}
                    >
                      {Array.from({ length: total_pages || 0 }, (_, i) => i + 1).map((val) => (
                        <option key={val} value={val}>{val}</option>
                      ))}
                    </FormSelect>
                  </Form.Group>

                  <p className={styles.top_pag_remain_val}>
                    of <span>{total_pages}</span> result
                  </p>
                </div>
              </>
            ) : (
              <NoDataFound />
            )}
          </div>

          {/* Modals */}
          {update_status_modal && (
            <MainUpdateStatusModal
              show={update_status_modal}
              onHide={() => setUpdate_status_modal(false)}
              status_id={update_status_id}
              lead_id={lead_id}
              est_closure_date={est_closure_date}
              setStatus_update_check={setStatus_update_check}
              setApi_del_msg={setApi_del_msg}
              setToast_show={setToast_show}
              setColor={setColor}
            />
          )}

          {reallocateLead_modal && (
            <ReallocationModal
              show={reallocateLead_modal}
              onHide={() => setReallocateLead_modal(false)}
              lead_id={lead_id}
              setApi_del_msg={setApi_del_msg}
              setToast_show={setToast_show}
              setColor={setColor}
            />
          )}

          {toast_show && (
            <MessageToast show={toast_show} setShow={setToast_show} api_msg={api_del_msg} color={color} />
          )}

          {/* Export (PDF) */}
          <div className={styles.print_content} ref={contentRef}>
            <ExportLayout data={leadsData} />
          </div>
        </>
      ) : (
        <Loader />
      )}
    </>
  );
}

export default ViewLeads;
