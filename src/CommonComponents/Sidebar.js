import React, { useRef, useState } from 'react'

//Css
import styles from  '../styles/CommonComponents/Sidebar.module.css'

//Image
import logo from '../assets/logo.png'

import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { IoIosSearch } from "react-icons/io";


import { NavLink, useNavigate } from 'react-router-dom';
import { FaAngleDown } from 'react-icons/fa6';
import { GoDotFill } from "react-icons/go";

import { IoSettingsOutline } from "react-icons/io5";
import { AiOutlineCloseCircle } from "react-icons/ai";

function Sidebar({main_list,setting_list,sidebar_ref,drp_ref,drp_title_ref,openDropdown,setOpenDropdown}) {


  //Toggle Drp
  const navigate = useNavigate()
  const toggle_drp_fun = (index,first_path) =>
  {
      navigate(first_path);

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

    setOpenDropdown(null); //Clear the open dropdown value
  }
  
  //Mobile sidebar
  const toggle_mob_fun = () =>
  {
    //Toggling sidebar
    sidebar_ref.current.classList.toggle(styles.mob_sidebar_main_div)
  }
  return (
    <>
      <div className={styles.sidebar_main_div} ref={sidebar_ref}>
        <div>
        <div className={styles.sidebar_logo_div}>
           <img src={logo} alt='logo' className={styles.sidebar_logo}/>

           {/* close icon */}
           <AiOutlineCloseCircle className={styles.close_icon} onClick={()=>toggle_mob_fun()}/>
        </div>

        <div className={styles.sidebar_content_main_div}>
          {/* Search,Menu */}
          <div>
        {/* <InputGroup className={styles.sidebar_search}>
        <InputGroup.Text>
        <IoIosSearch/>
        </InputGroup.Text>
        <Form.Control
          placeholder="Search"
          aria-label="Search"
        />
      </InputGroup> */}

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
                  onClick={(e)=>toggle_drp_fun(index,val.sub_menu_arr[0].menu_path)}>
             <p className='m-0 d-flex gap-2 align-items-center'>
             <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
             </p>
   
             <FaAngleDown className={styles.sidebar_drp_angle_icon}/>
            </div>
            <ul className={styles.sidebar_drp_ul}
               ref={(el) => drp_ref.current[index] = el}>
                {
                  val.sub_menu_arr.map((sub_val,index)=>{
                    return  <li key={index}>
                    <NavLink to={sub_val.menu_path}
                           className={({ isActive }) => {
                            return isActive ? `${styles.sidebar_active_drp_link} ${styles.sidebar_drp_link}` : styles.sidebar_drp_link;
                          }}
                           onTouchStart={(e) => {
                           navigate(sub_val.menu_path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }} 
                           >
                   <div className={styles.siberbar_drp_link_sub_div}>        
                  <GoDotFill className={styles.sidebar_drp_dot_icon}/> <span>{sub_val.menu_name}</span>
                  </div> 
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
                  onClick={()=>remove_active_drp_fun()}
                  onTouchStart={(e) => {
                           navigate(val.path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }}
                  >
         <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
         </NavLink>
         </li>
          })
        }
         


      </ul>
      </>

      {/* Setting Menu */}
      <>
      <p className={`${styles.sidebar_menu_title} mt-4 mb-2`}>
      Setting
      </p>

      <ul className={styles.sidebar_menu_ul}>
        {
          setting_list.map((val,index) => {
            return val.submenu ? 
            <li className={styles.sidebar_drp_li} key={index}>
            <div className={styles.sidebar_drp_main_div}
                  ref={(el) => drp_title_ref.current[index] = el}
                  onClick={(e)=>toggle_drp_fun(index,val.sub_menu_arr[0].menu_path)}>
             <p className='m-0 d-flex gap-2 align-items-center'>
             <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
             </p>
   
             <FaAngleDown className={styles.sidebar_drp_angle_icon}/>
            </div>
            <ul className={styles.sidebar_drp_ul}
               ref={(el) => drp_ref.current[index] = el}>
                {
                  val.sub_menu_arr.map((sub_val,index)=>{
                    return  <li key={index}>
                    <NavLink to={sub_val.menu_path}
                           className={({ isActive }) => {
                            return isActive ? `${styles.sidebar_active_drp_link} ${styles.sidebar_drp_link}` : styles.sidebar_drp_link;
                          }}
                           onTouchStart={(e) => {
                           navigate(sub_val.menu_path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }}
                          >
                  <div className={styles.siberbar_drp_link_sub_div}>        
                  <GoDotFill className={styles.sidebar_drp_dot_icon}/> <span>{sub_val.menu_name}</span>
                  </div>        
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
                  onClick={()=>remove_active_drp_fun()}
                  onTouchStart={(e) => {
                           navigate(val.path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }}>
         <val.icon_val className={styles.sidebar_icon}/> <span>{val.name}</span>
         </NavLink>
         </li>
          })
        }
         


      </ul>
      </>
      </div>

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
