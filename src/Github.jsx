import React, { useEffect, useState } from 'react'

function Github() {

    let [users, setusers]=useState([])

  useEffect(()=>{
      fetch("https://api.github.com/users").then((res)=>{

        res.json().then((result)=>{

            console.log(result);
            
            setusers(result);


        })
    })

  },[])

  return (
    <div>
      
      {
        users.map((user)=>{

            return (
                <>
                {user.login}
                <h2>{user.id}</h2>
                </>
            )
        })

      }
    </div>
  )
}

export default Github
