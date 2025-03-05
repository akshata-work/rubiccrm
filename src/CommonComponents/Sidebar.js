import React, { useRef, useState } from 'react'

//Css
import styles from  '../styles/CommonComponents/Sidebar.module.css'

//Image
import logo from '../assets/logo.png'

import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { IoIosSearch } from "react-icons/io";


import { NavLink } from 'react-router-dom';
import { FaAngleDown } from 'react-icons/fa';
import { GoDotFill } from "react-icons/go";

import { IoSettingsOutline } from "react-icons/io5";

function Sidebar({main_list,setting_list}) {

    //Display drp
  const drp_ref = useRef([]);
  const drp_title_ref = useRef([]);
  const [openDropdown, setOpenDropdown] = useState(null);

  //Toggle Drp
  const toggle_drp_fun = (index) =>
  {
      if(openDropdown === index)
      {
        drp_ref.current[index].classList.remove(styles.sidebar_display_drp)
        drp_title_ref.current[index].classList.remove(styles.sidebar_active_drp_link)
        setOpenDropdown(null)
      }
      else
      {
        //Removing other drp which are open
        drp_ref.current.forEach((el)=>{
          if(el)
          {
            el.classList.remove(styles.sidebar_display_drp)
          }
        })

        //Removing other active class of drp title 
        drp_title_ref.current.forEach((el)=>{
          if(el)
          {
            el.classList.remove(styles.sidebar_active_drp_link)
          }
        })
        drp_ref.current[index].classList.add(styles.sidebar_display_drp)
        drp_title_ref.current[index].classList.add(styles.sidebar_active_drp_link)
        setOpenDropdown(index)
      }

     
  }

  //On Clickof Non drp menu remove the drp if open
  const remove_active_drp_fun = () =>
  {
    //Removing other drp which are open
    drp_ref.current.forEach((el)=>{
      if(el)
      {
        el.classList.remove(styles.sidebar_display_drp)
      }
    })

    //Removing other active class of drp title 
    drp_title_ref.current.forEach((el)=>{
      if(el)
      {
        el.classList.remove(styles.sidebar_active_drp_link)
      }
    })
  }

  return (
    <>
      <div className={styles.sidebar_main_div}>
        <div className={styles.sidebar_logo_div}>
           <img src={logo} alt='logo' className={styles.sidebar_logo}/>
        </div>

        <div className={styles.sidebar_content_main_div}>
          {/* Search,Menu */}
          <div>
        <InputGroup className={styles.sidebar_search}>
        <InputGroup.Text>
        <IoIosSearch/>
        </InputGroup.Text>
        <Form.Control
          placeholder="Search"
          aria-label="Search"
        />
      </InputGroup>

      {/* Main Menu */}
      <>
      <p className={styles.sidebar_menu_title}>
      Main Menu
      </p>

      <ul className={styles.sidebar_menu_ul}>
        {
          main_list.map((val,index) => {
            return val.submenu ? 
            <li className={styles.sidebar_drp_li} key={index}>
            <div className={styles.sidebar_drp_main_div}
                  ref={(el) => drp_title_ref.current[index] = el}
                  onClick={(e)=>toggle_drp_fun(index)}>
             <p className={`${styles.sidebar_drp_link} m-0`}>
             <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
             </p>
   
             <FaAngleDown className={styles.sidebar_icon}/>
            </div>
            <ul className={styles.sidebar_drp_ul}
               ref={(el) => drp_ref.current[index] = el}>
                {
                  val.sub_menu_arr.map((sub_val,index)=>{
                    return  <li key={index}>
                    <NavLink to={sub_val.menu_path}
                           className={({ isActive }) => {
                            return isActive ? `${styles.sidebar_active_drp_link} ${styles.sidebar_drp_link}` : styles.sidebar_drp_link;
                          }}>
                  <GoDotFill className={styles.sidebar_icon}/> <span>{sub_val.menu_name}</span>
                 </NavLink>
                    </li>
                  })
                }
              
            </ul>
            </li>
            :
            <li key={index}>
         <NavLink to={val.path} 
                   className={({ isActive }) => {
                    return isActive ? `${styles.sidebar_active_link} ${styles.sidebar_link}` : styles.sidebar_link;
                  }}
                  onClick={()=>remove_active_drp_fun()}>
         <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
         </NavLink>
         </li>
          })
        }
         


      </ul>
      </>

      {/* Setting Menu */}
      <>
      <p className={styles.sidebar_menu_title}>
      Setting
      </p>

      <ul className={styles.sidebar_menu_ul}>
        {
          setting_list.map((val,index) => {
            return val.submenu ? 
            <li className={styles.sidebar_drp_li} key={index}>
            <div className={styles.sidebar_drp_main_div}
                  ref={(el) => drp_title_ref.current[index] = el}
                  onClick={(e)=>toggle_drp_fun(index)}>
             <p className={`${styles.sidebar_drp_link} m-0`}>
             <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
             </p>
   
             <FaAngleDown className={styles.sidebar_icon}/>
            </div>
            <ul className={styles.sidebar_drp_ul}
               ref={(el) => drp_ref.current[index] = el}>
                {
                  val.sub_menu_arr.map((sub_val,index)=>{
                    return  <li key={index}>
                    <NavLink to={sub_val.menu_path}
                           className={({ isActive }) => {
                            return isActive ? `${styles.sidebar_active_drp_link} ${styles.sidebar_drp_link}` : styles.sidebar_drp_link;
                          }}>
                  <GoDotFill className={styles.sidebar_icon}/> <span>{sub_val.menu_name}</span>
                 </NavLink>
                    </li>
                  })
                }
              
            </ul>
            </li>
            :
            <li key={index}>
         <NavLink to={val.path} 
                   className={({ isActive }) => {
                    return isActive ? `${styles.sidebar_active_link} ${styles.sidebar_link}` : styles.sidebar_link;
                  }}
                  onClick={()=>remove_active_drp_fun()}>
         <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
         </NavLink>
         </li>
          })
        }
         


      </ul>
      </>
      </div>

        </div>


      {/* Marketing Teams */}
      <div className={styles.sidebar_marketing_main_div}>
       <div className={styles.sidebar_mark_info_div}>
        <div className='d-flex gap-3'>
           <p className={styles.sidebar_mark_info}>
            M
           </p>

           <div>
            <p className={styles.sidebar_mark_subtitle}>
            On Teams
            </p>

            <p className={styles.sidebar_mark_title}>
            Marketing
            </p>
           </div>
        </div>

        <IoSettingsOutline className={styles.sidebar_mark_icon}/>
       </div>
      </div>
      </div>
    </>
  )
}

export default Sidebar
