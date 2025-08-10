import React, { useState } from 'react';
const EmailForm = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = email => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if(!validateEmail(email)){
      setError('Invalid Email Address!!');
    }
    else{
      setError('');
      alert(`Email Address is submitted: ${email}`);
    }
  };

  return(
     <form onSubmit={handleSubmit}>
      <input type='text'
      placeholder='Emaill Address'
      value={email}
      onChange={e => setEmail(e.target.value)}
      />
      <button type='submit'>Submit</button>
      {error && <p style={{color: 'red'}}>{error}</p>}
     </form>
  );

}


export default EmailForm;