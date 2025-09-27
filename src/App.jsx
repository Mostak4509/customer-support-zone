
import './App.css'
import Navbar from './component/Navbar/Navbar'
import Banner from './component/Banner/Banner'
import CustomerTicket from './component/CustomerTicket/CustomerTicket'
import { Suspense } from 'react'
import { ToastContainer } from 'react-toastify'


const fetchTicket = async () => {
  const res = await fetch("/TicketCard.json")
  return res.json() 
}

const TicketPromise = fetchTicket()
function App() {

  
 

  return (
    <>
    <Navbar></Navbar>
    {/* <Banner></Banner> */}
    <Suspense fallback={"Please waiit......"}>
      <CustomerTicket TicketPromise={TicketPromise}></CustomerTicket>
    </Suspense>
      
      
      

      <ToastContainer/>
     
    </>
  )
}

export default App
