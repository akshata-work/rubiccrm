import React, { useEffect, useRef, useState } from 'react'
import { Form } from 'react-bootstrap';

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import { GetFirstLetters } from '../../../CommonFunctions/GetFirstLetters';
import { GetUserList } from '../../../CommonFunctions/GetUserList';
import { useSelector } from 'react-redux';
import ClearCommentTabModal from './ClearCommentTabModal';
import button_loader from '../../../assets/button_loader.gif'

function CommentTab({setToast_show,setToast_msg,setColor,task_id}) {
 //User
 const auth_token = useSelector((state)=>state.crm_authData.token)
       const [user,setUser] = useState([])
       useEffect(()=>{
         getUserData()
       },[])
       const getUserData = async() =>
       {
         try
         {
           const res_data = await GetUserList(auth_token);
           //console.log('user list:',res_data)
           if(res_data.status === '1')
           {
             setUser(res_data.data)
           }
           else 
           {
             setUser([])
           }
         }
         catch(error)
         {
            console.error('API error:',error)
         }
       }

  const [formData, setFormData] = useState({ text: '' });
  const [errors, setErrors] = useState({});
  const [mentions, setMentions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef(null);
  const textareaRef = useRef(null);



 
  // const handleTextChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({ ...prev, [name]: value }));
  
  //   const match = value.match(/@(\w*)$/);
  //   if (match && user.length !== 0) {
  //     const searchTerm = match[1].toLowerCase();
  //     const filtered = user.filter((user) =>
  //       user.first_name.toLowerCase().startsWith(searchTerm)
  //     );
  //     setFilteredUsers(filtered);
  //     setShowDropdown(true);
  
  //     // Get the caret position
  //     const textarea = textareaRef.current;
  //     const { top, left } = textarea.getBoundingClientRect();
  //     const caretOffset = textarea.selectionEnd;
  
  //     // Calculate line height
  //     const lineHeight = parseFloat(window.getComputedStyle(textarea).lineHeight) || 20;
  
  //     // Calculate dropdown position
  //     setDropdownPosition({
  //       top: top + (Math.floor(caretOffset / textarea.cols) + 1) * lineHeight +10,
  //       left: left,
  //     });
  //   } else {
  //     setShowDropdown(false);
  //   }
  
  //   if (!!errors[name]) {
  //     setErrors((prev) => ({ ...prev, [name]: '' }));
  //   }
  // };
 
  //Better version
  const [clear_check,setClear_check] = useState(true)
  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setClear_check(false)
    setFormData((prev) => ({ ...prev, [name]: value }));
  
    const match = value.match(/@(\w*)$/);
    if (match && user.length !== 0) {
      const searchTerm = match[1].toLowerCase();
      const filtered = user.filter((user) =>
        user.first_name.toLowerCase().startsWith(searchTerm)
      );
      setFilteredUsers(filtered);
      setShowDropdown(true);
  
      // Get the textarea and caret position
      const textarea = textareaRef.current;
      const { top, left } = textarea.getBoundingClientRect();
      const caretPosition = textarea.selectionEnd;
  
      // Create a temporary div to calculate the position of the @
      const tempDiv = document.createElement("div");
      const style = window.getComputedStyle(textarea);
      Object.assign(tempDiv.style, {
        position: "absolute",
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        visibility: "hidden",
        top: 0,
        left: 0,
        font: style.font,
        padding: style.padding,
        border: style.border,
        lineHeight: style.lineHeight,
        width: `${textarea.clientWidth}px`,
      });
  
      tempDiv.textContent = value.slice(0, caretPosition);
      document.body.appendChild(tempDiv);
  
      // Improved dropdown position calculation
      const { height, width } = tempDiv.getBoundingClientRect();
      const lineHeight = parseFloat(style.lineHeight) || 20;
  
      // Get scroll offset to handle scrolling correctly
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
  
      // Calculate the top and left positions with fine-tuned spacing
      let calculatedLeft = left + width + scrollLeft;
      let calculatedTop = top + height + 5 + scrollTop;  // Fine-tuned gap between @ and dropdown
  
      // Check for horizontal overflow
      if (calculatedLeft + 200 > window.innerWidth + scrollLeft) {
        calculatedLeft = window.innerWidth + scrollLeft - 210;
      }
  
      // Check for vertical overflow
      if (calculatedTop + 150 > window.innerHeight + scrollTop) {
        calculatedTop = top + scrollTop - 150;
      }
  
      setDropdownPosition({
        top: calculatedTop,
        //left: calculatedLeft ,
      });
  
      // Clean up the temporary div
      document.body.removeChild(tempDiv);
    } else {
      setShowDropdown(false);
    }
  
    if (!!errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };



  const handleUserClick = (user) => {
    const match = formData.text.match(/@(\w*)$/);
    if (match && user) {
      const before = formData.text.substring(0, match.index);
      const after = formData.text.substring(match.index + match[0].length);
      const newText = `${before}@${user.first_name} ${user.last_name} ${after}`;
      setFormData({ ...formData, text: newText });
      if (!mentions.some((u) => u.id === user.id)) {
        setMentions([...mentions, user.id]);
      }
    }
    setShowDropdown(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const [comment_check,setComment_check] = useState(false)
  const [save_check,setSave_check] = useState(false)
  const handleSubmit = async(e) => {
    e.preventDefault();
    setSave_check(true)
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setSave_check(false)
    } else {
      try
      {
      const res_body = {
        task_id: task_id,
        comment: formData.text,
        mentioned_user_ids: mentions
      }
      //console.log('res_body:',res_body)
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/tasks/${task_id}/comments`,{
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json',
          'x-auth-token': auth_token
        },
        body: JSON.stringify(res_body)
    })
    const res_data = await response.json()
    //console.log('res_data:',res_data)
    if(res_data.status === '1')
    {
      setFormData({
        text: ''
       })
       setMentions([])

       setSave_check(false)
       setToast_show(true)
       setToast_msg(res_data.message)
       setColor('green')
       setComment_check(true)
       setClear_check(true)
    }
    else
    {
      setSave_check(false)
      setToast_show(true)
      setToast_msg(res_data.error)
      setColor('red')
      setClear_check(true)
    }
    }
    catch(error)
    {
      console.error('API error:',error)
    }
    }
  };

  const validate = () => {
    const newErrors = {};
    if (formData.text === '') {
      newErrors.text = 'Please enter the comment';
    }
    return newErrors;
  };

    //Close
     const [close_modal,setClose_modal] = useState(false)
          const close_fun = () => 
                     {
                        if(!clear_check)
                        {
                           setClose_modal(true)
                        }
                        
                     
                     }
  
    //Getting comments
    const [comment,setComment] = useState([])

    useEffect(()=>{
      setComment_check(false)
    getComment()
    },[task_id,comment_check])

    const getComment = async() =>
    {
      try
      {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/tasks/${task_id}/comments`,{
            method: 'GET',
            headers: {
              'Content-Type' : 'application/json',
              'x-auth-token': auth_token
            }
           })
           const res_data = await response.json()
           //console.log('res_data_comment:',res_data)
           if(res_data.status === '1')
           {
            setComment(res_data.data)
           }
           else
           {
            setComment([])
           }
          return res_data
        }
        catch(error)
        {
          console.log('API error:',error)
        }
    }
  return (

    <div>
     
    <Form.Group className={styles.add_form_grp}>
        <Form.Label className={styles.add_form_label}>
            Comments <span>*</span>
        </Form.Label>
        <div className={styles.comment_textarea}>
    <Form.Control as='textarea'
      ref={textareaRef}
      name='text'
      className={`${styles.add_form_input} h-auto`}
      value={formData.text}
      onChange={(e)=>handleTextChange(e)}
      rows={4}
      placeholder="Type your comment and tag users with @..."
    isInvalid={!!errors.text}/>
     <Form.Control.Feedback type='invalid'>
        {errors.text}
      </Form.Control.Feedback>

      {showDropdown && filteredUsers.length > 0 && (
      <div className={styles.comment_tag_name_main_div}
      ref={dropdownRef}
      style={{
        position: 'absolute',
        top: dropdownPosition.top,
        left: dropdownPosition.left,
        zIndex: 10, // To ensure it appears on top
      }}>
        {filteredUsers.map(user => (
          <div
            key={user.id}
            onClick={() => handleUserClick(user ? user : '')}
            className={styles.comment_tag_name}>
           {user.first_name ? `@ ${user.first_name} ${user.last_name}` : ''}
          </div>
        ))}
      </div>
    )}
    </div>
    </Form.Group>

   

<div className={`${styles.add_btn_main_div} justify-content-start mt-3`}>
        <button className={`${styles.save_btn} tbl_add_btn`} 
               onClick={(e)=>handleSubmit(e)}
               style={{pointerEvents : save_check ? 'none' : 'auto'}}
             >
        {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Submit'
               }
        </button>

        <button className={styles.close_btn} onClick={()=>close_fun()}
           disabled={clear_check}
                style={{
                        pointerEvents: clear_check ? 'none' : 'auto'
                        }}>
           Cancel
        </button>
        </div>

    
    {/* commenter info */}
    <div className='mt-4'>
    <p className={styles.comment_attach_subTask_list_title}>
      Comment List
    </p>
    {
      comment.length !== 0 ?
      <>
      {
        comment.map((val,index)=>{
          return <div className='mt-4' key={index}>
      
          <div className='d-flex gap-3 align-items-center'>
                  
                  <div className={styles.commenter_name_div}>
                  {val.commenter ? val.commenter.first_name ? GetFirstLetters(val.commenter.first_name) : '-' : '-'}
                 </div>
                 <div>
                     <p className={styles.commenter_name}>
                     {val.commenter ? val.commenter.first_name ? val.commenter.first_name : '-' : '-'}
                     </p>
                 </div>
               </div>
               {/* Comment and mentions */}
               <div className={styles.comment_info_div}>
                <p>
                {val.comment ? val.comment : '-'}
                </p>
               </div>
          </div>
        })
      }
      
      </>
      :
      <NoDataFound/>
    }
    </div>
    
        {
           close_modal &&
           <ClearCommentTabModal
           show={close_modal}
           onHide={()=>setClose_modal(false)}
           setFormData={setFormData}
           setErrors={setErrors}
           setClear_check={setClear_check}/>
         }
    
   {/* {console.log('mentions:',mentions)} */}
  </div>
  );
}

export default CommentTab
