import React from 'react'
import './Abc.css'
const App = () => {
  return (
    <div className='a'>
      <form>
      <h3 className='b'>Login Form</h3>
      <b>Email:-</b>
       <input type='email'placeholder='Enter your email'></input><br></br><br></br>
      <b>Password:-</b> 
      <input type='password' placeholder='Enter your password'></input><br></br><br></br>
      <button id="pooja" type='submit'>Submit</button>
      </form>
    </div>
  )
}
export default App