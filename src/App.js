
import { Navigate, Outlet, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';

//Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from './Login/Login';

import { useSelector } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';
import Sidebar from './CommonComponents/Sidebar';
import { SAMainMenuList } from './SuperAdmin/SASidebarList/SAMainMenuList';
import Navbar from './CommonComponents/Navbar';
import SADashboard from './SuperAdmin/SADashboard/SADashboard';
import { useRef, useState } from 'react';
import OverView from './SuperAdmin/Leads/OverView';
import ViewLeads from './SuperAdmin/Leads/ViewLeads';
import FollowUp from './SuperAdmin/Leads/FollowUp';
import AddLead from './SuperAdmin/Leads/AddLead';
import LeadDetails from './SuperAdmin/Leads/LeadDetails';
import EditLead from './SuperAdmin/Leads/EditLead';
import ViewClients from './SuperAdmin/CRM/ViewClients';
import AddClient from './SuperAdmin/CRM/AddClient';
import ClientDetails from './SuperAdmin/CRM/ClientDetails';
import EditClient from './SuperAdmin/CRM/EditClient';
import Users from './SuperAdmin/Users/Users';
import ListServer from './SuperAdmin/Server/ListServer';
import ServerDetails from './SuperAdmin/Server/ServerDetails';
import ListQuotation from './SuperAdmin/Quotation/ListQuotation';
import RenewalBilling from './SuperAdmin/Quotation/RenewalBilling';
import CreateQuotation from './SuperAdmin/Quotation/CreateQuotation';
import ListTasks from './SuperAdmin/Tasks/ListTasks';
import ListPMS from './SuperAdmin/PMS/ListPMS';
import ProjectTaskList from './SuperAdmin/PMS/ProjectTaskList';
import PMSTaskDetail from './SuperAdmin/PMS/TaskDetail';
import Department from './SuperAdmin/Master/Department/Department';
import QuotationDetails from './SuperAdmin/Quotation/QuotationDetails';
import ListPackages from './SuperAdmin/Server/Packages/ListPackages';
import TaskDetail from './SuperAdmin/Tasks/TaskDetail';
import ListProforma from './SuperAdmin/Proforma/ListProforma';
import CreateProforma from './SuperAdmin/Proforma/CreateProforma';
import ProformaDetails from './SuperAdmin/Proforma/ProformaDetails';
import CRMServices from './SuperAdmin/CRM/Services/Services';
import UpcomingTermination from './SuperAdmin/CRM/UpcomingTermination';
import TerminatedServices from './SuperAdmin/CRM/TerminatedServices';
import EditQuotation from './SuperAdmin/Quotation/EditQuotation';
import ProformaEdit from './SuperAdmin/Proforma/ProformaEdit';
import Services from './SuperAdmin/Master/Services/Services';
import Industries from './SuperAdmin/Master/Industries/Industries';

function App() {
  //Redux
  const user_role = useSelector((state)=> state.crm_authData.role)
  const user_token = useSelector((state)=> state.crm_authData.token)

  //Sidebar Compress
  const main_content_div_ref = useRef(null);
  const sidebar_ref = useRef(null);
  const drp_ref = useRef([]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const drp_title_ref = useRef([]);

  return (
    <div className="App">
    <Router>
      <Routes>
        <Route path='/' element={<Login/>}/>
        

        {/* Conditional Routing */}
        {
          user_role === 'admin' && user_token !== '' &&
          <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={SAMainMenuList}
                               sidebar_ref={sidebar_ref}
                               drp_ref={drp_ref}
                               drp_title_ref={drp_title_ref}
                               openDropdown={openDropdown}
                               setOpenDropdown={setOpenDropdown}/>
                      <div className='app_main_content_div' ref={main_content_div_ref}>
                         <Navbar main_content_div_ref={main_content_div_ref}
                                 sidebar_ref={sidebar_ref}
                                 drp_ref={drp_ref}
                                 openDropdown={openDropdown}
                                 setOpenDropdown={setOpenDropdown}/>
                      <div className='app_content_div'>
                        <Outlet/>
                      </div>
                      </div>
                    </div>
                  </ProtectedRoute>
                 }>
          <Route path='dashboard' element={<SADashboard/>}/>
          {/* Leads */}
          <Route path='overview-leads' element={<OverView/>}/>
          <Route path='view-leads' element={<ViewLeads/>}/>
          <Route path='follow-ups' element={<FollowUp/>}/>
          <Route path='add-lead' element={<AddLead/>}/>
          <Route path='lead-details' element={<LeadDetails/>}/>
          <Route path='edit-lead' element={<EditLead/>}/>
          {/* CRM */}
          <Route path='view-clients' element={<ViewClients/>}/>
          <Route path='add-client' element={<AddClient/>}/>
          <Route path='cilent-details' element={<ClientDetails/>}/>
          <Route path='edit-client' element={<EditClient/>}/>
          <Route path='services' element={<CRMServices/>}/>
          <Route path='upcoming-terminations' element={<UpcomingTermination/>}/>
          <Route path='terminated-services' element={<TerminatedServices/>}/>
          {/* Users */}
          <Route path='users' element={<Users/>}/>
          {/* Servers */}
          <Route path='servers' element={<ListServer/>}/>
          <Route path='server-details' element={<ServerDetails/>}/>
          <Route path='packages' element={<ListPackages/>}/>

          {/* Quotation */}
          <Route path='view-quotations' element={<ListQuotation/>}/>
          <Route path= 'renewal-and-billings' element={<RenewalBilling/>}/>
          <Route path= 'create-quotation' element={<CreateQuotation/>}/>
          <Route path= 'edit-quotation' element={<EditQuotation/>}/>
          <Route path= 'quotation-details' element={<QuotationDetails/>}/>

          {/* Proforma */}
          <Route path='view-proforma' element={<ListProforma/>}/>
          <Route path='create-proforma' element={<CreateProforma/>}/>
          <Route path='proforma-details' element={<ProformaDetails/>}/>
          <Route path='proforma-details' element={<ProformaDetails/>}/>
          <Route path='edit-proforma' element={<ProformaEdit/>}/>

          {/* Tasks */}
          <Route path='tasks' element={<ListTasks/>}/>
          <Route path='task-details' element={<TaskDetail/>}/>
          {/* PMS */}
          <Route path='pms' element={<ListPMS/>}/>
          <Route path='project-task-list' element={<ProjectTaskList/>}/>
          <Route path='pms-task-details' element={<PMSTaskDetail/>}/>

          {/* Master */}
          {/* Departments */}
          <Route path='master-departments' element={<Department/>}/>
          {/* service */}
          <Route path='master-services' element={<Services/>}/>
          {/* Industry */}
          <Route path='master-industries' element={<Industries/>}/>
         
          </Route>
        }

        {/* Catch-All Route for Unauthorized Access go to login. If any of the above mentioned path does'nt exists than following code will execute */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>

    {/* {console.log('user_role:',user_role)}
    {console.log('user_token:',user_token)} */}
    </div>
  );
}

export default App;
