import { useState } from 'react'
import { useEffect } from 'react';
import UserCard from './components/userCard';
function App() {

  const [users,setUsers]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((response)=>{
      if(!response.ok){
        throw new Error("Network response was not okay")
      }
      return response.json()
    })
    .then((data)=>{
      setUsers(data);
      setLoading(false);

    })
    .catch((error)=>{
    setError(error.message);
    setLoading(false);
    
    })
  },[])

  if (loading)return <h2>Loading....</h2>
  if (error)return <h2>Error:{error.message}</h2>

  return (
<div>
  <h1>Fetched posts</h1>
  <ul>
   {users.map((user)=>(
    <UserCard
    name={user.name}
    username={user.username}
    email={user.email}
    
    />
   ))}
  </ul>
</div>


  )
}

export default App

