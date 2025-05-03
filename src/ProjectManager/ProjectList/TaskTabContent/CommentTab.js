import React, { useRef, useState } from 'react'
import { Form } from 'react-bootstrap';

//Css
import styles from '../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'

function CommentTab() {
const usersList = [
    { id: 1, name: 'Bob', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { id: 2, name: 'Alice', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { id: 3, name: 'Charlie', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' }
  ];

  const [text, setText] = useState('');
  const [mentions, setMentions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [submitted, setSubmitted] = useState([]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);

    const match = value.match(/@(\w*)$/);
    if (match) {
      const searchTerm = match[1].toLowerCase();
      const filtered = usersList.filter((user) =>
        user.name.toLowerCase().startsWith(searchTerm)
      );
      setFilteredUsers(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleUserClick = (user) => {
    const match = text.match(/@(\w*)$/);
    if (match) {
      const before = text.substring(0, match.index);
      const after = text.substring(match.index + match[0].length);
      const newText = `${before}@${user.name} ${after}`;
      setText(newText);
      if (!mentions.some((u) => u.id === user.id)) {
        setMentions([...mentions, user]);
      }
    }
    setShowDropdown(false);
  };

  const handleSubmit = () => {
    if (!text.trim()) return;

    setSubmitted([...submitted, { text, mentions }]);
    setText('');
    setMentions([]);
  };

  return (

    <div>
    <Form.Group className={styles.add_form_grp}>
        <Form.Label className={styles.add_form_label}>
            Comments
        </Form.Label>
    <Form.Control as='textarea'
      className={`${styles.add_form_input} h-auto`}
      value={text}
      onChange={(e)=>handleTextChange(e)}
      rows={4}
      placeholder="Type your comment and tag users with @..."
    />
    </Form.Group>

    {showDropdown && filteredUsers.length > 0 && (
      <div className={styles.comment_tag_name_main_div}>
        {filteredUsers.map(user => (
          <div
            key={user.id}
            onClick={() => handleUserClick(user)}
            className={styles.comment_tag_name}>
            @{user.name}
          </div>
        ))}
      </div>
    )}

    <button className={`${styles.save_btn} tbl_add_btn`}onClick={handleSubmit}
    >
      Submit
    </button>

    {/* Submitted comments */}
    {
        submitted.length !== 0 &&
    <div className='mt-3'>
      <p className={styles.comment_submit_title}>Submitted Comments:</p>
      {submitted.map((entry, index) => (
        <div key={index} className={styles.comment_data_main_div}>
          <p className={styles.comment_tagged_name}>{entry.text}</p>
          {entry.mentions.length > 0 && (
            <div>
              <p className={styles.comment_tagged_title}>Tagged:</p>
              <div className={styles.comment_tagged_img_name_text_main_div}>
                {entry.mentions.map((user) => (
                  <div key={user.id} className={styles.comment_tagged_img_name_div}>
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className={styles.comment_tagged_img}/>
                    <span className={styles.comment_tagged_img_name}>{user.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
    }
   {/* {console.log('submitted:',submitted)} */}
  </div>
  );
}

export default CommentTab
