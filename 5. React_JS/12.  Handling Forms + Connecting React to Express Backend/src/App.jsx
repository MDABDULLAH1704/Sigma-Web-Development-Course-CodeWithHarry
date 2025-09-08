// ReactHook Form Link :- https://react-hook-form.com/
// ReactHook Form Link2 :- https://react-hook-form.com/get-started#Quickstart
// first install ReactHook Form:- npm install react-hook-form
import { useState } from 'react'
import './App.css'
import { useForm } from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }

  const onSubmit = async (data) => {
    // await delay(2)     // Simulating network delay
    // Website Link:- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
    let r = await fetch("http://localhost:3000/", {
      method: "POST", headers: {
        "Content-Type": "application/json",
      }, body: JSON.stringify(data)
    })
    let res = await r.text()
    console.log(data, res)
    // setError
    if (data.username === "shubham") {
      setError("myForm", { message: "Your form is not in good order because credential are invalid" })
    }
    if (data.username === "rohan") {
      setError("blocked", { message: "Sorry this user is blocked" })
    }
  }


  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("username", { required: { value: true, message: "This field is required" }, minLength: { value: 3, message: "Min length is 3" }, maxLength: { value: 8, message: "Max length is 8" } })} type="text" placeholder='username' />
          {errors.username && <div className='red'>{errors.username.message}</div>}
          <br />

          <input {...register("password", { minLength: { value: 7, message: "Min length is 7" } })} type="password" placeholder='password' />
          {errors.password && <div className='red'>{errors.password.message}</div>}
          <br />

          <input disabled={isSubmitting} type="submit" value='Submit' />
          {errors.myForm && <div className='red'>{errors.myForm.message}</div>}
          {errors.blocked && <div className='red'>{errors.blocked.message}</div>}
        </form>
      </div>
    </>
  )
}

export default App
