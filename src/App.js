
import { Navigate, Outlet, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';

//Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from './Login/Login';

import { useSelector } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';
import Sidebar from './CommonComponents/Sidebar';
import Navbar from './CommonComponents/Navbar';

//Admin
import { SAMainMenuList } from './SuperAdmin/SASidebarList/SAMainMenuList';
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
import ProjectDetails from './SuperAdmin/PMS/ProjectDetails';


//Sales
import { SidebarList } from './Sales/SidebarList/SidebarList';
import SalesDashboard from './Sales/Dashboard/SalesDashboard';
//Crm
import SalesViewClients from './Sales/CRM/ViewClients';
import SalesAddClient from './Sales/CRM/AddClient';
import SalesClientDetails from './Sales/CRM/ClientDetails';
import SalesEditClient from './Sales/CRM/EditClient';
import SalesCRMServices from './Sales/CRM/Services/Services';
import SalesUpcomingTermination from './Sales/CRM/UpcomingTermination';
import SalesTerminatedServices from './Sales/CRM/TerminatedServices';
//Leads
import SalesOverView from './Sales/Leads/OverView';
import SalesViewLeads from './Sales/Leads/ViewLeads';
import SalesFollowUp from './Sales/Leads/FollowUp';
import SalesAddLead from './Sales/Leads/AddLead';
import SalesLeadDetails from './Sales/Leads/LeadDetails';
import SalesEditLead from './Sales/Leads/EditLead';
//Task
import SalesListTasks from './Sales/Tasks/ListTasks';
import SalesTaskDetail from './Sales/Tasks/TaskDetail';

//Manager
import { ManagerSidebarList } from './Manager/SidebarList/ManagerSidebarList';
import ManagerDashboard from './Manager/Dashboard/ManagerDashboard';
//Crm
import ManagerViewClients from './Manager/CRM/ViewClients';
import ManagerAddClient from './Manager/CRM/AddClient';
import ManagerClientDetails from './Manager/CRM/ClientDetails';
import ManagerEditClient from './Manager/CRM/EditClient';
import ManagerCRMServices from './Manager/CRM/Services/Services';
import ManagerUpcomingTermination from './Manager/CRM/UpcomingTermination';
import ManagerTerminatedServices from './Manager/CRM/TerminatedServices';

//Task
import ManagerListTasks from './Manager/Tasks/ListTasks';
import ManagerTaskDetail from './Manager/Tasks/TaskDetail';
//PMS
import ManagerListPMS from './Manager/PMS/ListPMS';
import ManagerProjectTaskList from './Manager/PMS/ProjectTaskList';
import ManagerPMSTaskDetail from './Manager/PMS/TaskDetail';

//Coordinator
import { CoordinatorSidebarList } from './Coordinator/SidebarList/CoordinatorSidebarList';
import CoordinatorDashboard from './Coordinator/Dashboard/CoordinatorDashboard';
//Crm
import CoordinatorViewClients from './Coordinator/CRM/ViewClients';
import CoordinatorAddClient from './Coordinator/CRM/AddClient';
import CoordinatorClientDetails from './Coordinator/CRM/ClientDetails';
import CoordinatorEditClient from './Coordinator/CRM/EditClient';
import CoordinatorCRMServices from './Coordinator/CRM/Services/Services';
import CoordinatorUpcomingTermination from './Coordinator/CRM/UpcomingTermination';
import CoordinatorTerminatedServices from './Coordinator/CRM/TerminatedServices';
//Leads
import CoordinatorOverView from './Coordinator/Leads/OverView';
import CoordinatorViewLeads from './Coordinator/Leads/ViewLeads';
import CoordinatorFollowUp from './Coordinator/Leads/FollowUp';
import CoordinatorAddLead from './Coordinator/Leads/AddLead';
import CoordinatorLeadDetails from './Coordinator/Leads/LeadDetails';
import CoordinatorEditLead from './Coordinator/Leads/EditLead';
//Task
import CoordinatorListTasks from './Coordinator/Tasks/ListTasks';
import CoordinatorTaskDetail from './Coordinator/Tasks/TaskDetail';
//PMS
import CoordinatorListPMS from './Coordinator/PMS/ListPMS';
import CoordinatorProjectTaskList from './Coordinator/PMS/ProjectTaskList';
import CoordinatorPMSTaskDetail from './Coordinator/PMS/TaskDetail';
//Quotation
import CoordinatorListQuotation from './Coordinator/Quotation/ListQuotation';
import CoordinatorRenewalBilling from './Coordinator/Quotation/RenewalBilling';
import CoordinatorCreateQuotation from './Coordinator/Quotation/CreateQuotation';
import CoordinatorQuotationDetails from './Coordinator/Quotation/QuotationDetails';
import CoordinatorEditQuotation from './Coordinator/Quotation/EditQuotation';

//OnBoarding
import { OnBoardingSidebar } from './OnBoarding/SideBarList/OnBoardingSidebar';
import ListNotOnBoarded from './OnBoarding/ListNotOnBoarded/ListNotOnBoarded';
import ListOnBoarding from './OnBoarding/ListOnBoarding/ListOnBoarding';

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
        {/* Admin */}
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
          <Route path='project-details' element={<ProjectDetails/>}/>

          {/* Master */}
          {/* Departments */}
          <Route path='master-departments' element={<Department/>}/>
          {/* service */}
          <Route path='master-services' element={<Services/>}/>
          {/* Industry */}
          <Route path='master-industries' element={<Industries/>}/>
         
          </Route>
        }

        {/* Sales */}
        {
          user_role === 'sales' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={SidebarList}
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
          {/* Dashboard */}
          <Route path='dashboard' element={<SalesDashboard/>}/>
          
          {/* CRM */}
          <Route path='view-clients' element={<SalesViewClients/>}/>
          <Route path='add-client' element={<SalesAddClient/>}/>
          <Route path='cilent-details' element={<SalesClientDetails/>}/>
          <Route path='edit-client' element={<SalesEditClient/>}/>
          <Route path='services' element={<SalesCRMServices/>}/>
          <Route path='upcoming-terminations' element={<SalesUpcomingTermination/>}/>
          <Route path='terminated-services' element={<SalesTerminatedServices/>}/>

           {/* Leads */}
           <Route path='overview-leads' element={<SalesOverView/>}/>
          <Route path='view-leads' element={<SalesViewLeads/>}/>
          <Route path='follow-ups' element={<SalesFollowUp/>}/>
          <Route path='add-lead' element={<SalesAddLead/>}/>
          <Route path='lead-details' element={<SalesLeadDetails/>}/>
          <Route path='edit-lead' element={<SalesEditLead/>}/>

           {/* Tasks */}
           <Route path='tasks' element={<SalesListTasks/>}/>
          <Route path='task-details' element={<SalesTaskDetail/>}/>

          </Route>
        }

        {/* Manager */}
        {
          user_role === 'manager' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={ManagerSidebarList}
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
          {/* Dashboard */}
          <Route path='dashboard' element={<ManagerDashboard/>}/>
          
          {/* CRM */}
          <Route path='view-clients' element={<ManagerViewClients/>}/>
          <Route path='add-client' element={<ManagerAddClient/>}/>
          <Route path='cilent-details' element={<ManagerClientDetails/>}/>
          <Route path='edit-client' element={<ManagerEditClient/>}/>
          <Route path='services' element={<ManagerCRMServices/>}/>
          <Route path='upcoming-terminations' element={<ManagerUpcomingTermination/>}/>
          <Route path='terminated-services' element={<ManagerTerminatedServices/>}/>

           {/* Tasks */}
           <Route path='tasks' element={<ManagerListTasks/>}/>
          <Route path='task-details' element={<ManagerTaskDetail/>}/>

          {/* PMS */}
          <Route path='pms' element={<ManagerListPMS/>}/>
          <Route path='project-task-list' element={<ManagerProjectTaskList/>}/>
          <Route path='pms-task-details' element={<ManagerPMSTaskDetail/>}/>

          </Route>
        }

        {/* Coordinator */}
        {
          user_role === 'coordinator' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={CoordinatorSidebarList}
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
          {/* Dashboard */}
          <Route path='dashboard' element={<CoordinatorDashboard/>}/>
          
          {/* CRM */}
          <Route path='view-clients' element={<CoordinatorViewClients/>}/>
          <Route path='add-client' element={<CoordinatorAddClient/>}/>
          <Route path='cilent-details' element={<CoordinatorClientDetails/>}/>
          <Route path='edit-client' element={<CoordinatorEditClient/>}/>
          <Route path='services' element={<CoordinatorCRMServices/>}/>
          <Route path='upcoming-terminations' element={<CoordinatorUpcomingTermination/>}/>
          <Route path='terminated-services' element={<CoordinatorTerminatedServices/>}/>

           {/* Leads */}
           <Route path='overview-leads' element={<CoordinatorOverView/>}/>
          <Route path='view-leads' element={<CoordinatorViewLeads/>}/>
          <Route path='follow-ups' element={<CoordinatorFollowUp/>}/>
          <Route path='add-lead' element={<CoordinatorAddLead/>}/>
          <Route path='lead-details' element={<CoordinatorLeadDetails/>}/>
          <Route path='edit-lead' element={<CoordinatorEditLead/>}/>

           {/* Tasks */}
           <Route path='tasks' element={<CoordinatorListTasks/>}/>
          <Route path='task-details' element={<CoordinatorTaskDetail/>}/>

          {/* PMS */}
          <Route path='pms' element={<CoordinatorListPMS/>}/>
          <Route path='project-task-list' element={<CoordinatorProjectTaskList/>}/>
          <Route path='pms-task-details' element={<CoordinatorPMSTaskDetail/>}/>

           {/* Quotation */}
           <Route path='view-quotations' element={<CoordinatorListQuotation/>}/>
          <Route path= 'renewal-and-billings' element={<CoordinatorRenewalBilling/>}/>
          <Route path= 'create-quotation' element={<CoordinatorCreateQuotation/>}/>
          <Route path= 'edit-quotation' element={<CoordinatorEditQuotation/>}/>
          <Route path= 'quotation-details' element={<CoordinatorQuotationDetails/>}/>

          </Route>
        }

        {/* OnBoarding */}
        {
          user_role === 'onboarding' && user_token !== '' &&
          <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={OnBoardingSidebar}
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
          {/* Not Onboarded */}
          <Route path='new-client-onboardings' element={<ListNotOnBoarded/>}/>

          {/* OnBoarded */}
          <Route path='onboarded-clients' element={<ListOnBoarding/>}/>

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
