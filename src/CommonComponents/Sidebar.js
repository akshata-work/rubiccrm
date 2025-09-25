import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from  '../styles/CommonComponents/Sidebar.module.css'

//Image
import logo from '../assets/logo.png'


import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaAngleDown } from 'react-icons/fa6';
import { GoDotFill } from "react-icons/go";

import { BiLogOutCircle } from "react-icons/bi";
import { AiOutlineCloseCircle } from "react-icons/ai";

//Redux
import { fname_val,lname_val,reg_id_val,role_val,token_val,resetState } from '../authSlice'
import { useDispatch, useSelector } from 'react-redux';
import { GetFirstLetters } from '../CommonFunctions/GetFirstLetters';
import CapitalizeFirstLetter from '../CommonFunctions/CapitalizeFirstLetter';

function Sidebar({main_list,sidebar_ref,drp_ref,drp_title_ref,openDropdown,setOpenDropdown}) {


  //Toggle Drp
  const navigate = useNavigate()
  const location = useLocation();
const [activeDropdownIndex, setActiveDropdownIndex] = useState(null);

useEffect(() => {
  const currentPath = location.pathname;

   const matchedIndex = main_list.findIndex(menu =>
    menu.submenu &&
    menu.sub_menu_arr.some(sub =>
      currentPath === sub.menu_path || 
      (sub.extra_paths && sub.extra_paths.some(extra => currentPath === extra))
    )
  );

  //console.log('matchedIndex:',matchedIndex)
  if(matchedIndex !== -1) //findIndex returns the position of the first element which satisfies the condition inside findIndex if it does'nt staisfy than it returns -1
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

    drp_ref.current[matchedIndex].classList.add(styles.sidebar_display_drp)
  drp_title_ref.current[matchedIndex].classList.add(styles.sidebar_active_drp_link)
  setOpenDropdown(matchedIndex)
  }
  else //Without dropdown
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
    setOpenDropdown(null)
  }
  

  setActiveDropdownIndex(matchedIndex);
}, [location.pathname]);

  const toggle_drp_fun = (index,first_path,isActiveDropdown) =>
  {
      navigate(first_path);
      setActiveDropdownIndex(isActiveDropdown ? null : index)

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

  //LogOut
  const dispatch = useDispatch()
  const logout_fun = () =>
  {
     //Clearing all the values from the redux state
      dispatch(resetState())//clears old state
      dispatch(fname_val(''))
      dispatch(lname_val(''))
      dispatch(reg_id_val(''))
      dispatch(role_val(''))
      dispatch(token_val(''))

      //Clearing session Storage of forms
      sessionStorage.removeItem('add_client');
      sessionStorage.removeItem('add_lead');
  }
  
  //Redux Data
  const user_role = useSelector((state)=> state.crm_authData.role)
  const fname = useSelector((state)=>state.crm_authData.fname)
  const lname = useSelector((state)=>state.crm_authData.lname)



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

      {/* Main Menu */}
      <>

      {/* <ul className={styles.sidebar_menu_ul}>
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
         


      </ul> */}

      <ul className={styles.sidebar_menu_ul}>
  {main_list.map((val, index) => {
    const isActiveDropdown = index === activeDropdownIndex;

    return val.submenu ? (
      <li className={styles.sidebar_drp_li} key={index}>
        <div
          className={styles.sidebar_drp_main_div}
           ref={(el) => drp_title_ref.current[index] = el}
          //onClick={() => setActiveDropdownIndex(isActiveDropdown ? null : index)}
          onClick={(e)=>toggle_drp_fun(index,val.sub_menu_arr[0].menu_path,isActiveDropdown)}
        >
          <p className="m-0 d-flex gap-2 align-items-center">
            <val.icon_val className={styles.sidebar_icon} />
            <span>{val.name}</span>
          </p>
          <FaAngleDown className={styles.sidebar_drp_angle_icon} />
        </div>

        <ul
          className={styles.sidebar_drp_ul}
          ref={(el) => drp_ref.current[index] = el}
          style={{ display: isActiveDropdown ? 'block' : 'none' }}
        >
          {val.sub_menu_arr.map((sub_val, idx) => (
            <li key={idx}>
              <NavLink to={sub_val.menu_path}
                           className={({ isActive }) => {
                            return isActive ? `${styles.sidebar_active_drp_link_a_tag} ${styles.sidebar_drp_link}` 
                            : sub_val.extra_paths && sub_val.extra_paths.some(extra => location.pathname.startsWith(extra)) ?
                            `${styles.sidebar_active_drp_link_a_tag} ${styles.sidebar_drp_link}` //To show the sub menu active
                            : styles.sidebar_drp_link;
                          }}
                           onTouchStart={(e) => {
                           navigate(sub_val.menu_path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }} 
                           >
                <div className={styles.siberbar_drp_link_sub_div}>
                  <GoDotFill className={styles.sidebar_drp_dot_icon} />
                  <span>{sub_val.menu_name}</span>
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      </li>
    ) : (
      <li key={index}>
        <NavLink
          to={val.path}
          className={({ isActive }) =>
            isActive
              ? `${styles.sidebar_active_link} ${styles.sidebar_link}`
              : val.extra_paths_main && val.extra_paths_main.some(extra => location.pathname.startsWith(extra)) ?
              `${styles.sidebar_active_link} ${styles.sidebar_link}` 
              :styles.sidebar_link
          }
          onClick={() => {
            setActiveDropdownIndex(null);
            remove_active_drp_fun()
            toggle_mob_fun();
          }}
          onTouchStart={(e) => {
                           navigate(val.path);
                           toggle_mob_fun(); // Call your sidebar close function
                           }}
        >
          <val.icon_val className={styles.sidebar_icon} />
          <span>{val.name}</span>
        </NavLink>
      </li>
    );
  })}
</ul>
      </>
      </div>

        </div>
        </div>


      {/* Marketing Teams */}
      <div className={styles.sidebar_marketing_main_div}>
       <div className={styles.sidebar_mark_info_div}>
        <div className='d-flex gap-3 align-items-center'>
           <p className={styles.sidebar_mark_info}>
            {GetFirstLetters(`${fname} ${lname}`)}
           </p>

           <div>
            {/* <p className={styles.sidebar_mark_subtitle}>
            On Teams
            </p> */}

            <p className={styles.sidebar_mark_title}>
            {CapitalizeFirstLetter(user_role)}
            </p>

             <p className={styles.sidebar_logged_user_name}>
                        {`${fname} ${lname}`}
                       </p>
           </div>
        </div>
         
        <div className={styles.logout_main_div}>
        <BiLogOutCircle className={styles.sidebar_mark_icon} 
                        onClick={()=>logout_fun()}/>
           <div className={styles.logout_text}>
           Logout
           </div>
           </div>
      
       </div>
      </div>
      </div>
    </>
  )
}

export default Sidebar
