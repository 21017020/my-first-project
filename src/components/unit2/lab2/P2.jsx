import {useState,useEffect} from 'react';

export default function P2()
{
    const [user , setUser] = useState([]);

    useEffect (()=>
    {
        fetch("https://6b225eb141ba3cb43e905ce9.mockapi.io/user")
            .then(res=>res.json())
            .then(data=>{
                setUser(data);
            })
            .catch(error => {
                console.log("error fetching data :",error)
            })
    },[]);

    return (
        <>
            <h1>User List</h1>
            {user.map(u => (
                <div key={u.id}>
                     <h3>{u.name}</h3>
                    <hr/>
                </div>
            ))}
      </>
    );
}