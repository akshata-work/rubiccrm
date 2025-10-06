import React, { lazy, useEffect, useMemo, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

// Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

// Icons
import { IoSearch } from "react-icons/io5";
import { Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../../../CommonFunctions/GetTableSortColumn';
import NoDataFound from '../../../CommonComponent/NoDataFound';

import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { useSelector } from 'react-redux';

// TODO: replace with your actual API util that returns { success: boolean, tasks: [] }
import { GetTaskTemplateList } from '../GetTaskTemplateList';

const Edit = lazy(() => import('../Modals/Edit'));
const Delete = lazy(() => import('../Modals/Delete'));
const MessageToast = lazy(() => import('../../../CommonComponent/MessageToast'));

function ListTable({ task_check, setTask_check, template_id }) {
  const [rows, setRows] = useState([]);
  const [originalRows, setOriginalRows] = useState([]);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  const [searchVal, setSearchVal] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const [task_id, setTaskId] = useState(null);

  // Toast
  const [toast_show, setToast_show] = useState(false);
  const [api_del_msg, setApi_del_msg] = useState('');
  const [color, setColor] = useState('');

  const auth_token = useSelector((state) => state.crm_authData.token);

  // Helpers
  const cap = (s) => (typeof s === 'string' && s.length ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const fmtDateTime = (iso) => {
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '-';
      // Adjust if you want only date: d.toLocaleDateString()
      return d.toLocaleString();
    } catch {
      return '-';
    }
  };

  const fetchData = async () => {
    try {
      // Expecting: { success: true, tasks: [...] }
      const res = await GetTaskTemplateList(auth_token, template_id);
      if (res?.success && Array.isArray(res.tasks)) {
        const data = res.tasks.map((t) => ({
          id: t.id ?? '-',
          title: t.title ?? '-',
          description: t.description ?? '-',
          estimated_hours: t.estimated_hours ?? '-',
          priority: cap(t.priority ?? '-'),
          order_index: t.order_index ?? '-',
          created_at: t.created_at ?? null,
          created_at_str: t.created_at ? fmtDateTime(t.created_at) : '-',
          template_id: t.template_id ?? '-',
        }));
        setRows(data);
        setOriginalRows(data);
      } else {
        setRows([]);
        setOriginalRows([]);
      }
    } catch (e) {
      console.error('Task list fetch error:', e);
      setRows([]);
      setOriginalRows([]);
    }
  };

  useEffect(() => {
    setTask_check(false);
    fetchData();
    // re-fetch when modals close to reflect updates/deletes
  }, [task_check, editModal, deleteModal]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSort = (column) => {
    const sorted = GetTableSortColumn(rows, column, sortConfig, setSortConfig);
    setRows(sorted);
  };

  const onSearch = (e) => {
    const val = e.target.value || '';
    setSearchVal(val);

    if (!val) {
      setRows(originalRows);
      return;
    }
    const q = val.toLowerCase();
    const filtered = originalRows.filter((r) =>
      (r.title ?? '').toLowerCase().includes(q) ||
      (r.description ?? '').toLowerCase().includes(q) ||
      String(r.estimated_hours ?? '').toLowerCase().includes(q) ||
      (r.priority ?? '').toLowerCase().includes(q) ||
      String(r.order_index ?? '').toLowerCase().includes(q) ||
      (r.created_at_str ?? '').toLowerCase().includes(q)
    );
    setRows(filtered);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') onSearch(e);
  };

  // Actions
  const onEdit = (id) => {
    setTaskId(id);
    setEditModal(true);
  };

  const onDelete = (id) => {
    setTaskId(id);
    setDeleteModal(true);
  };

  // Optional: memoize columns if you want to tweak headers in one place
  const columns = useMemo(
    () => [
      { key: 'title', label: 'Title' },
      { key: 'description', label: 'Description' },
      { key: 'estimated_hours', label: 'Est. Hours' },
      { key: 'priority', label: 'Priority' },
      { key: 'order_index', label: 'Order' },
      { key: 'created_at_str', label: 'Created' },
    ],
    []
  );

  return (
    <>
      {/* Top Bar */}
      <div className={`${styles.top_bar_main_div} ps-0 pe-0`}>
        <div className={styles.topbar_search_list}>
          <InputGroup className={styles.top_search_bar}>
            <InputGroup.Text>
              <IoSearch style={{ color: searchVal !== '' ? '#4F4F4F' : '#2A2A3C80' }} />
            </InputGroup.Text>
            <Form.Control
              name="search_val"
              value={searchVal}
              onChange={onSearch}
              onKeyDown={onKeyDown}
              style={{ color: searchVal !== '' ? '#4F4F4F' : '#2A2A3C80' }}
              placeholder="Search Task Templates"
            />
          </InputGroup>
        </div>
      </div>

      {/* List */}
      <div className={styles.list_main_div}>
        {rows.length ? (
          <Table className={styles.list_main_table} responsive>
            <thead>
              <tr>
                <th>#</th>
                {columns.map((c) => (
                  <th key={c.key}>
                    <div className="d-flex gap-2 align-items-center">
                      {c.label}
                      <div className="d-flex gap-0 flex-column">
                        <FaAngleUp className={styles.list_angle} onClick={() => handleSort(c.key)} />
                        <FaAngleDown className={styles.list_angle} onClick={() => handleSort(c.key)} />
                      </div>
                    </div>
                  </th>
                ))}
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.id ?? idx}>
                  <td>{idx + 1}</td>
                  <td>{r.title || '-'}</td>
                  <td>{r.description || '-'}</td>
                  <td>{r.estimated_hours ?? '-'}</td>
                  <td>{r.priority || '-'}</td>
                  <td>{r.order_index ?? '-'}</td>
                  <td>{r.created_at_str || '-'}</td>
                  <td>
                    <div className={styles.dept_serv_action_main_div}>
                     
                      <div className="action_view_edit_del_div action_view_del_ter_div" onClick={() => onDelete(r.id)}>
                        <RiDeleteBinLine />
                        <div className="action_text_div">Delete</div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <NoDataFound />
        )}
      </div>

      {/* Modals */}
      {editModal && (
        <Edit
          show={editModal}
          onHide={() => setEditModal(false)}
          task_id={task_id}
          setApi_del_msg={setApi_del_msg}
          setToast_show={setToast_show}
          setColor={setColor}
        />
      )}

      {deleteModal && (
        <Delete
          show={deleteModal}
          onHide={() => setDeleteModal(false)}
          task_id={task_id}
          setApi_del_msg={setApi_del_msg}
          setToast_show={setToast_show}
          setColor={setColor}
        />
      )}

      {/* Toast */}
      {toast_show && (
        <MessageToast show={toast_show} setShow={setToast_show} api_msg={api_del_msg} color={color} />
      )}
    </>
  );
}

export default ListTable;
