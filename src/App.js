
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
import CreateQuotation from './SuperAdmin/Quotation/CreateQuotation';
import ListTasks from './SuperAdmin/Tasks/ListTasks';
import ListPMS from './SuperAdmin/PMS/ListPMS';
import PMSTaskDetail from './SuperAdmin/PMS/TaskDetail';
import Department from './SuperAdmin/Master/Department/Department';
import QuotationDetails from './SuperAdmin/Quotation/QuotationDetails';
import ListPackages from './SuperAdmin/Server/Packages/ListPackages';
import TaskDetail from './SuperAdmin/Tasks/TaskDetail';
import ListProforma from './SuperAdmin/Proforma/ListProforma';
import CreateProforma from './SuperAdmin/Proforma/CreateProforma';
import ProformaDetails from './SuperAdmin/Proforma/ProformaDetails';
import CRMServices from './SuperAdmin/CRM/Services/Services';
import RenewalBilling from './SuperAdmin/CRM/RenewalBilling';
import UpcomingTermination from './SuperAdmin/CRM/UpcomingTermination';
import TerminatedServices from './SuperAdmin/CRM/TerminatedServices';
import EditQuotation from './SuperAdmin/Quotation/EditQuotation';
import ProformaEdit from './SuperAdmin/Proforma/ProformaEdit';
import Services from './SuperAdmin/Master/Services/Services';
import Industries from './SuperAdmin/Master/Industries/Industries';
import TaskTemplate from './SuperAdmin/Master/TaskTemplate/TaskTemplate';
import ProjectDetails from './SuperAdmin/PMS/ProjectDetails';
import TaskList from './SuperAdmin/PMS/TaskPage/TaskList';
import SalesSearchForm from './SuperAdmin/Reports/Forms/SalesSearchForm';
import SalesReport from './SuperAdmin/Reports/SalesReport';
import ActiveClienteleSearchForm from './SuperAdmin/Reports/Forms/ActiveClienteleSearchForm';
import ActiveClienteleReport from './SuperAdmin/Reports/ActiveClienteleReport';
import TeamReportSearchForm from './SuperAdmin/Reports/Forms/TeamReportSearchForm';
import TeamReport from './SuperAdmin/Reports/TeamReport';
import TerminationsReport from './SuperAdmin/Reports/TerminationsReport';
import ServerReport from './SuperAdmin/Reports/ServerReport';
import RenewalReport from './SuperAdmin/Reports/RenewalReport';
import AddPMS from './SuperAdmin/PMS/AddPMS';
import Revenue from './SuperAdmin/CRM/Revenue';
import SAListNotOnBoarded from './SuperAdmin/OnBoarding/ListNotOnBoarded/ListNotOnBoarded';
import SAListOnBoarding from './SuperAdmin/OnBoarding/ListOnBoarding/ListOnBoarding';
import State from './SuperAdmin/Master/State/State';
import Country from './SuperAdmin/Master/Country/Country';
import Designation from './SuperAdmin/Master/Designation/Designation';
import Sources from './SuperAdmin/Master/Sources/Sources';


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
import SalesRenewalBilling from './Sales/CRM/RenewalBilling'
import SalesRevenue from './Sales/CRM/Revenue';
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
//Proforma
import SalesListProforma from './Sales/Proforma/ListProforma';
import SalesCreateProforma from './Sales/Proforma/CreateProforma';
import SalesProformaDetails from './Sales/Proforma/ProformaDetails';
import SalesProformaEdit from './Sales/Proforma/ProformaEdit';

//Quotation
import SalesListQuotation from './Sales/Quotation/ListQuotation';
import SalesCreateQuotation from './Sales/Quotation/CreateQuotation';
import SalesEditQuotation from './Sales/Quotation/EditQuotation';
import SalesQuotationDetails from './Sales/Quotation/QuotationDetails';


//OnBoarding
import { OnBoardingSidebar } from './OnBoarding/SideBarList/OnBoardingSidebar';
import ListNotOnBoarded from './OnBoarding/ListNotOnBoarded/ListNotOnBoarded';
import ListOnBoarding from './OnBoarding/ListOnBoarding/ListOnBoarding';
//Internal Task
import OBListTasks from './OnBoarding/Tasks/ListTasks';
import OBTaskDetail from './OnBoarding/Tasks/TaskDetail';


//Project Manager
import { PMSidebarList } from './ProjectManager/SidebarList/PMSidebarList';
//PMS
import PMListPMS from './ProjectManager/ProjectList/ListPMS';
import PMPMSTaskDetail from './ProjectManager/ProjectList/TaskDetail';
import PMProjectDetails from './ProjectManager/ProjectList/ProjectDetails';
import PMTaskList from './ProjectManager/TaskList/TaskList';
import PMAddPMS from './ProjectManager/ProjectList/AddPMS';
import PMListOnBoarding from './ProjectManager/OnBoarding/ListOnBoarding/ListOnBoarding';
import PMClientDetails from './ProjectManager/OnBoarding/ListOnBoarding/ClientDetails';
//Internal Task
import PMListTasks from './ProjectManager/Tasks/ListTasks';
import PMTaskDetail from './ProjectManager/Tasks/TaskDetail';

//Team Leader
import { TLSidebarList } from './TeamLeader/SidebarList/TLSidebarList';
//PMS
import TLListPMS from './TeamLeader/ProjectList/ListPMS';
import TLPMSTaskDetail from './TeamLeader/ProjectList/TaskDetail';
import TLProjectDetails from './TeamLeader/ProjectList/ProjectDetails';
import TLTaskList from './TeamLeader/TaskList/TaskList';
//Internal Task
import TLListTasks from './TeamLeader/Tasks/ListTasks';
import TLTaskDetail from './TeamLeader/Tasks/TaskDetail';

//Team Members
import { TMSidebarList } from './TeamMember/SidebarList/TMSidebarList';
//PMS
import TMListPMS from './TeamMember/ProjectList/ListPMS';
import TMPMSTaskDetail from './TeamMember/ProjectList/TaskDetail';
import TMProjectDetails from './TeamMember/ProjectList/ProjectDetails';
import TMTaskList from './TeamMember/TaskList/TaskList';
//Internal Task
import TMListTasks from './TeamMember/Tasks/ListTasks';
import TMTaskDetail from './TeamMember/Tasks/TaskDetail';

//Server Admin
import { SASidebarList } from './ServerAdmin/SidebarList/SASidebarList';
//Crm
import SAViewClients from './ServerAdmin/CRM/ViewClients';
import SAAddClient from './ServerAdmin/CRM/AddClient';
import SAClientDetails from './ServerAdmin/CRM/ClientDetails';
import SAEditClient from './ServerAdmin/CRM/EditClient';
import SACRMServices from './ServerAdmin/CRM/Services/Services';

//Proforma
import SAListProforma from './ServerAdmin/Proforma/ListProforma';
import SACreateProforma from './ServerAdmin/Proforma/CreateProforma';
import SAProformaDetails from './ServerAdmin/Proforma/ProformaDetails';
import SAProformaEdit from './ServerAdmin/Proforma/ProformaEdit';

//Quotation
import SAListQuotation from './ServerAdmin/Quotation/ListQuotation';
import SACreateQuotation from './ServerAdmin/Quotation/CreateQuotation';
import SAEditQuotation from './ServerAdmin/Quotation/EditQuotation';
import SAQuotationDetails from './ServerAdmin/Quotation/QuotationDetails';

//Server
import SAListServer from './ServerAdmin/Server/ListServer';
import SAServerDetails from './ServerAdmin/Server/ServerDetails';
import SAListPackages from './ServerAdmin/Server/Packages/ListPackages';

import DummyProformaPage from './SuperAdmin/Proforma/PrintProforma/DummyProformaPage';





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
          <Route path= 'renewal-and-billings' element={<RenewalBilling/>}/>
          <Route path= 'revenue' element={<Revenue/>}/>
          {/* Users */}
          <Route path='users' element={<Users/>}/>
          {/* Servers */}
          <Route path='servers' element={<ListServer/>}/>
          <Route path='server-details' element={<ServerDetails/>}/>
          <Route path='packages' element={<ListPackages/>}/>

          {/* Quotation */}
          <Route path='view-quotations' element={<ListQuotation/>}/>
          <Route path= 'create-quotation' element={<CreateQuotation/>}/>
          <Route path= 'edit-quotation' element={<EditQuotation/>}/>
          <Route path= 'quotation-details' element={<QuotationDetails/>}/>

          {/* Proforma */}
          <Route path='view-proforma' element={<ListProforma/>}/>
          <Route path='create-proforma' element={<CreateProforma/>}/>
          <Route path='proforma-details' element={<ProformaDetails/>}/>
          <Route path='edit-proforma' element={<ProformaEdit/>}/>

          {/* Tasks */}
          <Route path='internal-tasks' element={<ListTasks/>}/>
          <Route path='internal-task-details' element={<TaskDetail/>}/>
          {/* PMS */}
          <Route path='pms' element={<ListPMS/>}/>
          <Route path='add-pms' element={<AddPMS/>}/>
          <Route path='pms-task-details' element={<PMSTaskDetail/>}/>
          <Route path='project-details' element={<ProjectDetails/>}/>
          <Route path='task-list' element={<TaskList/>}/>

          {/* Master */}
          {/* Departments */}
          <Route path='master-departments' element={<Department/>}/>
          {/* service */}
          <Route path='master-services' element={<Services/>}/>
          {/* Industry */}
          <Route path='master-industries' element={<Industries/>}/>
          {/* Task Template */}
          <Route path='task-template' element={<TaskTemplate/>}/>
          {/* Country */}
          <Route path='country' element={<Country/>}/>
           {/* State */}
          <Route path='states' element={<State/>}/>
          {/* Designation */}
          <Route path='designation' element={<Designation/>}/>
          {/* Sources */}
          <Route path='sources' element={<Sources/>}/>

          {/* Reports */}
          <Route path='sales-report-form' element={<SalesSearchForm/>}/>
          <Route path='sales-report-result' element={<SalesReport/>}/>
          <Route path='active-clientele-report-form' element={<ActiveClienteleSearchForm/>}/>
          <Route path='active-clientele-report-result' element={<ActiveClienteleReport/>}/>
          <Route path='team-report-form' element={<TeamReportSearchForm/>}/>
          <Route path='team-report-result' element={<TeamReport/>}/>
          <Route path='terminations-report' element={<TerminationsReport/>}/>
          <Route path='server-report' element={<ServerReport/>}/>
          <Route path='renewal-report' element={<RenewalReport/>}/>
          
          {/* Onboarding */}
          {/* Not Onboarded */}
          <Route path='new-client-onboardings' element={<SAListNotOnBoarded/>}/>

          {/* OnBoarded */}
          <Route path='onboarded-clients' element={<SAListOnBoarding/>}/>


          {/* Dummy Proforma */}
          {/* <Route path='dummy-proforma' element={<DummyProformaPage/>}/> */}
         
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
           <Route path= 'renewal-and-billings' element={<SalesRenewalBilling/>}/>
           <Route path= 'revenue' element={<SalesRevenue/>}/>

           {/* Leads */}
           <Route path='overview-leads' element={<SalesOverView/>}/>
          <Route path='view-leads' element={<SalesViewLeads/>}/>
          <Route path='follow-ups' element={<SalesFollowUp/>}/>
          <Route path='add-lead' element={<SalesAddLead/>}/>
          <Route path='lead-details' element={<SalesLeadDetails/>}/>
          <Route path='edit-lead' element={<SalesEditLead/>}/>

           {/* Tasks */}
           <Route path='internal-tasks' element={<SalesListTasks/>}/>
          <Route path='internal-task-details' element={<SalesTaskDetail/>}/>

           {/* Quotation */}
          <Route path='view-quotations' element={<SalesListQuotation/>}/>
          <Route path= 'create-quotation' element={<SalesCreateQuotation/>}/>
          <Route path= 'edit-quotation' element={<SalesEditQuotation/>}/>
          <Route path= 'quotation-details' element={<SalesQuotationDetails/>}/>

          {/* Proforma */}
          <Route path='view-proforma' element={<SalesListProforma/>}/>
          <Route path='create-proforma' element={<SalesCreateProforma/>}/>
          <Route path='proforma-details' element={<SalesProformaDetails/>}/>
          <Route path='edit-proforma' element={<SalesProformaEdit/>}/>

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

          {/* Internal Tasks */}
           <Route path='internal-tasks' element={<OBListTasks/>}/>
          <Route path='internal-task-details' element={<OBTaskDetail/>}/>

          </Route>
        }

        {/* Project Manger */}
        {
          user_role === 'manager' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={PMSidebarList}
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

          {/* PMS */}
          <Route path='pms' element={<PMListPMS/>}/>
          <Route path='add-pms' element={<PMAddPMS/>}/>
          <Route path='pms-task-details' element={<PMPMSTaskDetail/>}/>
          <Route path='project-details' element={<PMProjectDetails/>}/>
          <Route path='task-list' element={<PMTaskList/>}/>

           {/* Onboarding */}

          {/* OnBoarded */}
          <Route path='onboarded-clients' element={<PMListOnBoarding/>}/>
          <Route path='cilent-details' element={<PMClientDetails/>}/>

           {/* Internal Tasks */}
           <Route path='internal-tasks' element={<PMListTasks/>}/>
          <Route path='internal-task-details' element={<PMTaskDetail/>}/>

          </Route>
        }

        {/* Team Leader */}
        {
          user_role === 'teamleader' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={TLSidebarList}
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

          {/* PMS */}
          <Route path='pms' element={<TLListPMS/>}/>
          <Route path='pms-task-details' element={<TLPMSTaskDetail/>}/>
          <Route path='project-details' element={<TLProjectDetails/>}/>
          <Route path='task-list' element={<TLTaskList/>}/>

           {/* Internal Tasks */}
           <Route path='internal-tasks' element={<TLListTasks/>}/>
          <Route path='internal-task-details' element={<TLTaskDetail/>}/>

          </Route>
        }

        {/* Team Member */}
        {
          user_role === 'staff' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={TMSidebarList}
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

          {/* PMS */}
          <Route path='pms' element={<TMListPMS/>}/>
          <Route path='pms-task-details' element={<TMPMSTaskDetail/>}/>
          <Route path='project-details' element={<TMProjectDetails/>}/>
          <Route path='task-list' element={<TMTaskList/>}/>

          {/* Internal Tasks */}
           <Route path='internal-tasks' element={<TMListTasks/>}/>
          <Route path='internal-task-details' element={<TMTaskDetail/>}/>

          </Route>
        }

        {/* Server Admin */}
        {
          //change the user name once added in the api
          user_role === 'server_admin' && user_token !== '' &&
           <Route path='/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={SASidebarList}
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
          
          {/* CRM */}
          <Route path='view-clients' element={<SAViewClients/>}/>
          <Route path='add-client' element={<SAAddClient/>}/>
          <Route path='cilent-details' element={<SAClientDetails/>}/>
          <Route path='edit-client' element={<SAEditClient/>}/>
          <Route path='services' element={<SACRMServices/>}/>

          {/* Proforma */}
          <Route path='view-proforma' element={<SAListProforma/>}/>
          <Route path='create-proforma' element={<SACreateProforma/>}/>
          <Route path='proforma-details' element={<SAProformaDetails/>}/>
          <Route path='edit-proforma' element={<SAProformaEdit/>}/>

           {/* Quotation */}
          <Route path='view-quotations' element={<SAListQuotation/>}/>
          <Route path= 'create-quotation' element={<SACreateQuotation/>}/>
          <Route path= 'edit-quotation' element={<SAEditQuotation/>}/>
          <Route path= 'quotation-details' element={<SAQuotationDetails/>}/>

           {/* Servers */}
          <Route path='servers' element={<SAListServer/>}/>
          <Route path='server-details' element={<SAServerDetails/>}/>
          <Route path='packages' element={<SAListPackages/>}/>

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
