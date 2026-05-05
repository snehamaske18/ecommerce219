import React from 'react'
import { useForm } from 'react-hook-form'

function Form3() {
    let {handleSubmit, register, reset}=useForm();


    function display(data){

        console.log(data);
        

        reset()
    }

  return (
    <div>
      

             <form action=""  onSubmit={handleSubmit(display)} >

        <input type="text" name="" id=""   placeholder='Enter name'  {...register("name")}  />  <br />
        <input type="email" name="" placeholder='Enter email' id=""  {...register("email")}  />  <br />
        <input type="password" name="" placeholder='Enter password'  {...register("password")} id="" /> <br />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Form3


