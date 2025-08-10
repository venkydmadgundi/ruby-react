import React, { useState } from 'react';
const GitHubRepos = () => {
  const [username, setUsername] = useState('');
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState('');

  const fetchRepos = async() =>{
    try{
      const res = await fetch(`https://api.github.com/users/${username}/repos`);
      if(!res.ok) throw new Error("User Not found!!!");
      const data = await res.json();
      setRepos(data);
      setError('');
    } catch(err){
      setError(err.message);
      setRepos([]);
    }
  };

  return(
    <div>
      <input 
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder='Github username....'
      />
      <button onClick={fetchRepos}>Search..</button>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <ul>
        {repos.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url} target='_blank'>{repo.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );

}

export default GitHubRepos;