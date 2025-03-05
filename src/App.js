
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
import { SASettingList } from './SuperAdmin/SASidebarList/SASettingList';

function App() {
  //Redux
  const user_role = useSelector((state)=> state.authData.role)
  const user_token = useSelector((state)=> state.authData.token)
  return (
    <div className="App">
    <Router>
      <Routes>
        <Route path='/' element={<Login/>}/>
        

        {/* Conditional Routing */}
        {
          user_role === 'superadmin' && user_token !== '' &&
          <Route path='/dashboard/*'
                 element={
                  <ProtectedRoute>
                    <div className='dashboard'>
                      <Sidebar main_list={SAMainMenuList} setting_list={SASettingList}/>
                      <div className='app_main_content_div'>
                         <Navbar/>
                      <div className='app_content_div'>
                        <Outlet/>
                      </div>
                      </div>
                    </div>
                  </ProtectedRoute>
                 }>
          <Route path='' element={<SADashboard/>}/>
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
