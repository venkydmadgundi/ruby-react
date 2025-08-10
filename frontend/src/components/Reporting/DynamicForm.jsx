import React, { useState, useEffect } from 'react';
const DynamicForm = ({ text }) => {
  const [emails, setEmails] = useState([""]);

  const updateEmail = (index, value) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  }

  const addField = () => setEmails([...emails, ""]);
  const removeField = (index) => setEmails(emails.filter((_, i) => i !== index));

  return(
    <div>
      {emails.map((email, i) =>(
        <div key={i}>
          <input
            value={email}
            onChange={(e) => updateEmail(i,e.target.value)}
          />
          <button onClick={()=> removeField(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addField}>Add Email</button>
    </div>
  );
}


export default DynamicForm;