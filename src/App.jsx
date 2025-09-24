
import { Suspense, useState } from 'react'
import './App.css'
import Container from './Components/Container'
import Cointainer from './Components/Container'
import Navbar from './Components/Navbar'
import ToggleBtn from './Components/ToggleBtn'
import IssuesManagment from './Components/IssuesManagment'


const fetchIssue=async()=>{
  const result=await fetch('/Data.json')
  return result.json()
}
function App() {
const fetchPromise=fetchIssue()


  return (
    <>
  

  <Cointainer> </Cointainer>
  

<Navbar></Navbar>
  {/* Box */}
  <Suspense fallback={<h1>Loading......</h1>}>
 <IssuesManagment fetchPromise={fetchPromise}></IssuesManagment>

</Suspense>


    </>
  )
}

export default App
