import React, { lazy, useState } from 'react'

//Css
import styles from '../styles/CommonComponents/Navbar.module.css'

import sidebar_styles from '../styles/CommonComponents/Sidebar.module.css'

//Icon
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { RiNotification2Fill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import MessageToast from '../SuperAdmin/CommonComponent/MessageToast';

const ChangePassword =lazy(()=>import('./ChangePassword')) ;

function Navbar({main_content_div_ref,sidebar_ref,drp_ref,openDropdown,setOpenDropdown}) {
  //Reduce sidebar
  const [side_open_icon,setSide_open_icon] = useState(false);

  const toggle_close_sidebar = () =>
  {
    main_content_div_ref.current.classList.add('main_content_div_close');

    //Sidebar
    sidebar_ref.current.classList.add(sidebar_styles.active_sidebar_main_div)

    //Removing if any drp is open
    drp_ref.current.forEach((el)=>{
      if(el)
      {
        el.classList.remove(sidebar_styles.sidebar_display_drp)
      }
    })
   
    //Removing if any drp value is open
    setOpenDropdown(null)

    //Change icon
    setSide_open_icon(true)
  }

  //Open Sidebar
  const toggle_open_sidebar = () =>
  {
    main_content_div_ref.current.classList.remove('main_content_div_close');

    //Sidebar
    sidebar_ref.current.classList.remove(sidebar_styles.active_sidebar_main_div)

    //Change icon
    setSide_open_icon(false)
  }
  
  // Mobile View
  const toggle_mobile_sidebar = () =>
  {
     //Toggling sidebar
     sidebar_ref.current.classList.toggle(sidebar_styles.mob_sidebar_main_div)
  }
 //Change Password
  const [changePassword,setChangePassword] = useState(false)
  const [toast_show,setToast_show] = useState(false)
  const [api_del_msg,setApi_del_msg] = useState('')
  const [color,setColor] = useState('')
  return (
    <>
      <div className={styles.nav_main_div}>
        {/* Icon */}
        <>
        <div className={styles.nav_side_icon_desk_div}>
         <div className={styles.nav_icon_div} onClick={()=>toggle_close_sidebar()}
              style={{display: side_open_icon ? 'none' : 'flex'}}>
          <HiOutlineMenuAlt3/>
         </div>

         <div className={styles.nav_icon_div} onClick={()=>toggle_open_sidebar()}
              style={{display: side_open_icon ? 'flex' : 'none'}}>
          <HiOutlineMenuAlt2/>
         </div>
         </div>

         {/* Mobile View */}
         <div className={`${styles.nav_icon_div} ${styles.nav_icon_mob_div}`} onClick={()=>toggle_mobile_sidebar()}>
          <HiOutlineMenuAlt2/>
         </div>
         </>

         {/* Notification & Profile */}
         <div className={styles.nav_notif_prof_main_div}>
         <div className={styles.nav_change_bar_notify_main_div}>
           <RiNotification2Fill className={styles.nav_notif_icon}/>
           <div className={styles.nav_change_notify_text}>
            Notification
           </div>
           </div>

           <div className={styles.nav_divider}></div>
           
           <div className={styles.nav_change_bar_notify_main_div}>
           <button className={styles.nav_change_pass_btn} 
                   onClick={()=>setChangePassword(true)}>
             <FaUser/>
           </button>
           <div className={styles.nav_change_notify_text}>
            Change<br/>Password
           </div>
           </div>

           {/* <div className={styles.nav_prof_main_div}>
            <div className={styles.nav_prof_div}>
               M
            </div>

            <FaAngleDown />
           </div> */}
         </div>
      </div>
      {/* Modals */}
      {
        changePassword &&
        <ChangePassword
        show={changePassword}
        onHide={()=>setChangePassword(false)}
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
     }

     {
              toast_show &&
              <MessageToast
              show={toast_show}
              setShow={setToast_show}
              api_msg={api_del_msg}
            color={color}/>
            }
    </>
  )
}

export default Navbar
