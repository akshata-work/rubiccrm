import React, { createContext, useEffect, useState } from 'react'
import Section1 from './Components/ListsServer/Section1';
import Section2 from './Components/ListsServer/Section2';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';
import { GetServerList } from './GetServerList';
import { endOfMonth, startOfMonth } from 'date-fns';

//Context API
export const ServerListContext = createContext()
function ListServer() {
  //Token 
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)

  const [doughnutData, setDoughnutData] = useState({})
  const [progressBarData, setProgressBarData] = useState({})
  const [listServerData, setListServerData] = useState({})

  useEffect(() => {
    fetchAllData()
  },[])


  const fetchAllData = async () => {
    try {
      const doughnutRes = await getDoughnutData()
      const progressBarRes = await getProgressBar()
      const listServerRes = await getListServer()

      setDoughnutData(doughnutRes)
      setProgressBarData(progressBarRes)
      setListServerData(listServerRes)
    } catch (err) {
      console.error('Error fetching data:', err)
    } 
  }

  //Section1
  
  const getDoughnutData = async () =>
  {
    try
    {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/graph/overview?reg_id=${reg_id}`,{
       method: 'GET',
       headers: {
         'x-auth-token': auth_token
       }
      })
      const res_data = await response.json()
      return res_data
    }
    catch(error)
    {
      setDoughnutData({});
      setProgressBarData({});
      setListServerData({});
     console.error('Api error:',error)
    }
  }

  const getProgressBar = async () =>
  {
    try
    {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/graph/utilisation?reg_id=${reg_id}`,{
       method: 'GET',
       headers: {
         'x-auth-token': auth_token
       }
      })
      const res_data = await response.json()
      return res_data
    }
    catch(error)
    {
      setDoughnutData({});
      setProgressBarData({});
      setListServerData({});
     console.error('Api error:',error)
    }
  }

  //Section 2
  
  const getListServer = async () =>
  {  
    try
    {
      const res_data = await GetServerList(auth_token,reg_id)
      return res_data
    }
    catch(error)
    {
      setDoughnutData({});
      setProgressBarData({});
      setListServerData({});
      console.log('API error:',error)
    }
  }

  const [add_modal,setAdd_modal] = useState(false)
  const [edit_modal,setEdit_modal] = useState(false)
  const [delete_modal,setDelete_modal] = useState(false)
  
  // Date Range
  const [dateRange, setDateRange] = useState({ 
  start: startOfMonth(new Date()),
  end: endOfMonth(new Date()),
});
  return (
    <>
    {
      (Object.keys(doughnutData || {}).length !== 0 &&
      Object.keys(progressBarData || {}).length !== 0 &&
      Object.keys(listServerData || {}).length !== 0) ?
      <>
      <ServerListContext.Provider 
        value={{add_modal,setAdd_modal,edit_modal,setEdit_modal,delete_modal,setDelete_modal}}>
    {/* Chart & Progress Bar */}
    <Section1 getDoughnutData={getDoughnutData} 
              getProgressBar={getProgressBar} 
              dateRange={dateRange} setDateRange={setDateRange}/>

    {/* Table */}
    <Section2 getListServer={getListServer} dateRange={dateRange} setDateRange={setDateRange}/>
    </ServerListContext.Provider>
      </>
      :
      <Loader/>
    }
    
     {/* {console.log('doughnutData',Object.keys(doughnutData).length)}
     {console.log('progressBarData',progressBarData)}
     {console.log('listServerData',listServerData)} */}

{/* {console.log('add_modal',add_modal)}
     {console.log('edit_modal',edit_modal)}
     {console.log('delete_modal',delete_modal)}  */}
    </>
  )
}

export default ListServer
