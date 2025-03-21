import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../styles/Tasks/DetailTaskModal.module.css'
import Modal from 'react-bootstrap/Modal';

//Icons
import { IoClose } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { HiDotsHorizontal } from "react-icons/hi";
import { GoDotFill } from "react-icons/go";
import { IoTriangleSharp } from "react-icons/io5";
import { MdOutlineModeEdit } from "react-icons/md";
import { MdOutlineDelete } from "react-icons/md";
import { RxDragHandleDots2 } from "react-icons/rx";


import { Col, Form, ProgressBar, Row } from 'react-bootstrap';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import ProgressBarComp from '../CommonComponent/ProgressBarComp';
import EditTask from './EditTask';
import AddSubTask from './AddSubTask';
import EditSubTask from './EditSubTask';

function DetailModal(props) {

    //Option ref
    const option_dot_main_ref =useRef(null)
    const option_dot_ref = useRef(null)
    const [option_drp,setOption_drp] = useState(false);

    const display_option_div = () =>
    {
        option_dot_ref.current.classList.toggle(styles.show_option)
        setOption_drp(!option_drp)
    }

       //Closing the filter drp when clicked outside the div
   const handleClickOutside = (event) => 
    {
        if(option_dot_ref.current && !option_dot_ref.current.contains(event.target) &&
        option_dot_main_ref.current && !option_dot_main_ref.current.contains(event.target))
           {
            option_dot_ref.current.classList.remove(styles.show_option)
           }
    }
  
    useEffect(()=>{
      if(option_drp)
      {
        document.addEventListener('mousedown',handleClickOutside)
      }
      else
      {
        document.removeEventListener('mousedown',handleClickOutside)
      }
    },[option_drp])
   //End of Closing the filter drp when clicked outside the div

   const [hover_display,setHover_display] =useState({id: null,text: false})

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

   //OnClick
   const [edit_modal,setEdit_modal] = useState(false)
   const [addSubTask,setAddSubTask] = useState(false)
   const [editSubTask,setEditSubTask] = useState(false)

   //Edit
   const edit_fun = () =>
   {
    props.onHide();
    setEdit_modal(true)
   }

   //Add Sub Task
   const add_sub_task_fun = () =>
   {
    props.onHide();
    setAddSubTask(true)
   }

   //Edit Sub Task
   const edit_sub_task_fun = () =>
    {
     props.onHide();
     setEditSubTask(true)
    }
  return (
    <>
       <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className={styles.task_detail_modal}>
      <Modal.Header className={styles.task_detail_header}>
       <p className={styles.task_modal_title}>
           Task Details
        </p>
        
        <div className='d-flex gap-2 align-items-center'>
        {/* View */}
        <div className={styles.task_detail_view_div}>
           <MdOutlineRemoveRedEye /> 6
        </div>
        <div className={styles.task_detail_dot_main_div} ref={option_dot_main_ref}
             onClick={()=> display_option_div()}>
            <HiDotsHorizontal className={styles.task_detail_dot_icon}/>

            <div className={styles.task_dot_option_div} ref={option_dot_ref}>
              <ul className={styles.task_dot_option_ul}>
                <li onClick={()=>edit_fun()}>
                    Edit
                </li>

                <li>
                    Delete
                </li>

                <li>
                    Move
                </li>
              </ul>
            </div>
        </div>

        <IoClose className={styles.timeline_modal_icon} onClick={props.onHide}/>
        </div>
          
      </Modal.Header>
      <Modal.Body className='p-0'>
        <Row className='m-0'>
            <Col lg={8} className={styles.task_detail_info_col}>
               <div className={styles.task_detail_info_main_div}>
                 <p className={styles.task_detail_title}>
                 Design System
                 </p>

                 <p className={styles.task_detail_info}>
                 The design system in the web version currently needs improvement and includes the addition of several other components.
                 </p>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Status
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_info_status_prority}
                       style={{color: '#D7A70F',
                               backgroundColor: '#FCF4D9'}}>
                    In Progress
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Assigned To
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <div className={styles.task_detail_assigned_to_div}>
                    <p className={styles.task_detail_info_assigned}>
                    Dea Ananda
                    </p>

                    <p className={styles.task_detail_info_assigned}>
                    Akmal Nasrulloh
                    </p>
                    </div>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Start Date
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    January 8, 2024
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Due Date
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    January 13, 2024
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Priority
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_info_status_prority}
                       style={{color: '#4FD70F',
                               backgroundColor: '#4FD70F1A'}}>
                   <GoDotFill/> Low
                    </p>
                    </Col>
                 </Row>

                 <Row>
                    <Col md={3} xs={3}>
                    <p className={styles.task_detail_info_detail}>
                    Category
                    </p>
                    </Col>

                    <Col md={9} xs={9}>
                    <p className={styles.task_detail_content}>
                    Development
                    </p>
                    </Col>
                 </Row>

               </div>


                 {/* Tabs */}
                 <Tabs
      defaultActiveKey="sub_task"
      className={styles.dash_tab}
    >
      <Tab eventKey="sub_task" title="Subtasks">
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
                  onMouseEnter={()=>setHover_display({id: 1,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 1,text: true})}
                  >
            <Form.Check
             label="Pagination"
             className={styles.task_detail_tab_subtask_check}/>
            
            {
               hover_display.id === 1 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}
                  onMouseEnter={()=>setHover_display({id: 2,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 2,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 2 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 3,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 3 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                   onMouseEnter={()=>setHover_display({id: 4,text: true})}
                   //onMouseLeave={()=>setHover_display({id: null,text: false})}
                   onTouchStart={()=>setHover_display({id: 4,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 4 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                   onMouseEnter={()=>setHover_display({id: 5,text: true})}
                   //onMouseLeave={()=>setHover_display({id: null,text: false})}
                   onTouchStart={()=>setHover_display({id: 5,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 5 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>


         </div>
         </div>

         {/* Sub  Task 2 */}
         <div  className='mt-3'>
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
                  onMouseEnter={()=>setHover_display({id: 1,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 1,text: true})}
                  >
            <Form.Check
             label="Pagination"
             className={styles.task_detail_tab_subtask_check}/>
            
            {
               hover_display.id === 1 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            
            </div>
            
            {/* Div 2 */}
            <div className={styles.task_tab_subtask_check_div}
                  onMouseEnter={()=>setHover_display({id: 2,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 2,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 2 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>

            {/* Div 3 */}
            <div className={styles.task_tab_subtask_check_div}
                  onMouseEnter={()=>setHover_display({id: 3,text: true})}
                  //onMouseLeave={()=>setHover_display({id: null,text: false})}
                  onTouchStart={()=>setHover_display({id: 3,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 3 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>

             {/* Div 4 */}
             <div className={styles.task_tab_subtask_check_div}
                   onMouseEnter={()=>setHover_display({id: 4,text: true})}
                   //onMouseLeave={()=>setHover_display({id: null,text: false})}
                   onTouchStart={()=>setHover_display({id: 4,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 4 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>
            
             {/* Div 5 */}
             <div className={styles.task_tab_subtask_check_div}
                   onMouseEnter={()=>setHover_display({id: 5,text: true})}
                   //onMouseLeave={()=>setHover_display({id: null,text: false})}
                   onTouchStart={()=>setHover_display({id: 5,text: true})}>
            <Form.Check
             label="Accordian"
             className={styles.task_detail_tab_subtask_check}/>
               {
               hover_display.id === 5 && hover_display.text &&
               <div className={styles.task_detail_tab_subtask_hover_div}>
                <MdOutlineModeEdit className={styles.task_detail_tab_subtask_edit} onClick={()=>edit_sub_task_fun()}/>
                <MdOutlineDelete className={styles.task_detail_tab_subtask_delete}/>
                <RxDragHandleDots2 className={styles.task_detail_tab_subtask_dots}/>
               </div> 
            }
            </div>


         </div>
         </div>
         
        </div>
      </Tab>
      <Tab eventKey="attachments" title="Attachments">
        <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
      </Tab>
      <Tab eventKey="comments" title="Comments">
      <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
      </Tab>
    </Tabs>
            </Col>

            <Col lg={4} className='p-0'>
            {/* Progress Bar */}
             <div className={styles.task_detail_progress_main_div}>
               <p className={styles.task_detail_progress_title}>
               Project Stats
               </p>

               <ProgressBarComp name='Progress' percentage='60'/>
             </div>
            {/* End of Progress Bar */}

            {/* Created Div */}
            <div className={styles.tast_detail_created_main_div}>
              <p>
              Created 19 December 2024 at 14:02
              </p>

              <p>
              Updated 19 December 2024 at 14:02
              </p>

            </div>
            {/* End of Created div */}
            </Col>
        </Row>
        
      </Modal.Body>
      
    </Modal>

    {/* Modal */}
    <EditTask 
    show={edit_modal}
    onHide={()=>setEdit_modal(false)}
    />

    <AddSubTask
     show={addSubTask}
     onHide={()=>setAddSubTask(false)}
     />

     <EditSubTask
     show={editSubTask}
     onHide={()=>setEditSubTask(false)}
     />
    </>
  )
}

export default DetailModal
