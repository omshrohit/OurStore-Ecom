import { useState } from 'react'
import AllRouter from './AllRoutes'
import Button from './components/Button'


function App() {


  return(
    <>
     <AllRouter/>
     {/* <Button text="Add to Cart" onClick={()=>alert("Shoping is on")} varient='primary' />
      <br />
      <br />
      <Button text="Cancle" onClick={()=>alert("what's the reason")} varient='secondary'/>
      <br />
      <br />
      <Button text="Remove" onClick={()=>alert("Are you sure!")} varient='danger'/> */}

    </>
  )
}

export default App
