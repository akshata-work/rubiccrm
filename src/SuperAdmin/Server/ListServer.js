import React, { useEffect, useState } from 'react'
import Section1 from './Components/ListsServer/Section1';
import Section2 from './Components/ListsServer/Section2';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';
import { GetServerList } from './GetServerList';


function ListServer() {
  //Token 
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)

  const [doughnutData, setDoughnutData] = useState({})
  const [progressBarData, setProgressBarData] = useState({})
  const [listServerData, setListServerData] = useState({})

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [doughnutRes, progressBarRes, listServerRes] = await Promise.all([
          getDoughnutData(),
          getProgressBar(),
          getListServer()
        ])

        setDoughnutData(doughnutRes)
        setProgressBarData(progressBarRes)
        setListServerData(listServerRes)
      } catch (err) {
        console.error('Error fetching data:', err)
      } 
    }

    fetchAllData()
  }, [doughnutData,progressBarData,listServerData])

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
     console.error('Api error:',error)
    }
  }

  //Section 2
  
  const getListServer = async () =>
  {
     const res_data = await GetServerList(auth_token,reg_id)
     return res_data
  }
  return (
    <>
    {
      (
      Object.keys(doughnutData).length !== 0 && 
      Object.keys(progressBarData).length !== 0 &&
      Object.keys(listServerData).length !== 0) ?
      <>
    {/* Chart & Progress Bar */}
    <Section1 getDoughnutData={getDoughnutData} getProgressBar={getProgressBar}/>

    {/* Table */}
    <Section2 getListServer={getListServer}/>
      </>
      :
      <Loader/>
    }
     {/* {console.log('doughnutData',doughnutData)}
     {console.log('progressBarData',progressBarData)}
     {console.log('listServerData',listServerData)} */}
    </>
  )
}

export default ListServer
