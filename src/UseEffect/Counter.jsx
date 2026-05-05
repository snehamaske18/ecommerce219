import React, { useEffect, useState } from 'react'

function Counter() {

 let [count, setcount]=useState(0)



 useEffect(()=>{

let timer=setInterval(()=>{

    setcount(count+1);
},1000)

return  (
   ()=>{
     clearInterval(timer)
   }
)


    },[count])
  return (
    <div>
      
<h1>{count}</h1>
    </div>
  )
}

export default Counter
