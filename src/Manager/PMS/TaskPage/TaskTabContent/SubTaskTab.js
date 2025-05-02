import React, { useEffect, useRef,useState } from 'react'
//Css
import styles from '../../../../SuperAdmin/styles/PMS/TaskDetails.module.css'
import { Form} from 'react-bootstrap'

//Icons
import { IoTriangleSharp } from "react-icons/io5";
import AddSubTask from '../AddSubTask'
import EditSubTask from '../EditSubTask'
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";

function SubTaskTab() {
//Tabs
 const [addSubTask,setAddSubTask] = useState(false)
   const [editSubTask,setEditSubTask] = useState(false)

   //Open the subtask
   const open_ref = useRef([])
   const [open_id,setOpen_id] = useState(null)
   const open_subtask_fun = (id) =>
   {
     if(open_id === id)
     {
      open_ref.current[id].classList.remove(styles.active_subtask)
      setOpen_id(null)
     }
     else
     {
      //Clearing the opened drp
      open_ref.current.forEach((el)=>{
        if(el)
        {
          el.classList.remove(styles.active_subtask)
        }
      })

      open_ref.current[id].classList.add(styles.active_subtask)
      setOpen_id(id)
     }
   }
     //Add Sub Task
         const add_sub_task_fun = () =>
            {
             setAddSubTask(true)
            }
         
            //Edit Sub Task
            const edit_sub_task_fun = () =>
             {
              setEditSubTask(true)
             }
  return (
    <>
      <div className={styles.task_detail_tab_content_main_div}>
          {/* Sub  Task 1 */}
          <div className='mt-3'>
         <div className='d-flex justify-content-between align-items-center'>
          <div className='d-flex gap-2 align-items-center'>
            <IoTriangleSharp className={styles.task_detail_tab_icon} onClick={() => open_subtask_fun(1)}/>
            <p className={styles.task_detail_tab_content_title}>
                Subtask
            </p>

            <p className={styles.task_detail_tab_content_count}>
            12/25
            </p>
          </div>

          <button className={styles.task_detail_tab_content_add_btn}
                  onClick={()=>add_sub_task_fun()}>
            + Add Subtask
          </button>
         </div>

         {/* Content */}
        <div className={styles.task_tab_subtask_div}
             ref={(el)=>open_ref.current[1]=el}>
            {/* Div 1 */}
            <div className={styles.task_tab_subtask_check_div}
                 >
           <Form.Check
                  type='checkbox'
                  label='Pagination'
                  className={styles.task_detail_tab_subtask_check}
            />
            
           
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}>
            <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  // onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  // onMouseLeave={()=>setHover_display({id: null,text: false})}
                  // onTouchStart={()=>setHover_display({id: 3,text: true})}
                  >
           <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
            
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
          <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
           <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
              
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>


         </div>
         </div>

         {/* Sub  Task 2 */}
         <div className='mt-3'>
         <div className='d-flex justify-content-between align-items-center'>
          <div className='d-flex gap-2 align-items-center'>
            <IoTriangleSharp className={styles.task_detail_tab_icon} onClick={() => open_subtask_fun(2)}/>
            <p className={styles.task_detail_tab_content_title}>
                Subtask
            </p>

            <p className={styles.task_detail_tab_content_count}>
            12/25
            </p>
          </div>

          <button className={styles.task_detail_tab_content_add_btn}
                  onClick={()=>add_sub_task_fun()}>
            + Add Subtask
          </button>
         </div>

         {/* Content */}
        <div className={styles.task_tab_subtask_div}
             ref={(el)=>open_ref.current[2]=el}>
            {/* Div 1 */}
            <div className={styles.task_tab_subtask_check_div}
                 >
           <Form.Check
                  type='checkbox'
                  label='Pagination'
                  className={styles.task_detail_tab_subtask_check}
            />
            
           
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}>
            <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                {/* Edit */}
                <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  // onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  // onMouseLeave={()=>setHover_display({id: null,text: false})}
                  // onTouchStart={()=>setHover_display({id: 3,text: true})}
                  >
            <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
            
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
           <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
               
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                  >
            <Form.Check
                  type='checkbox'
                  label='Accordian'
                  className={styles.task_detail_tab_subtask_check}
            />
              
               <div className={styles.task_detail_tab_subtask_hover_div}>
                 {/* Edit */}
                 <div className='action_view_edit_del_div'
                      onClick={()=>edit_sub_task_fun()}>
                  <FaRegEdit/>
                <div className='action_text_div'>
                  Edit
                </div>
                </div>
                                
                {/* Delete */}
                <div className='action_view_edit_del_div'>
                  <RiDeleteBinLine/>
                <div className='action_text_div'>
                    Delete
                </div>
                </div>
               </div> 
            
            </div>


         </div>
         </div>
         
        </div>

        {
    addSubTask &&
      <AddSubTask
      show={addSubTask}
      onHide={()=>setAddSubTask(false)}
      />
    }


    {
      editSubTask &&
       <EditSubTask
     show={editSubTask}
     onHide={()=>setEditSubTask(false)}
     />
    }
    </>
  )
}

export default SubTaskTab
