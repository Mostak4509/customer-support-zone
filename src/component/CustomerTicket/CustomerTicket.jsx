
import React, { use, useState } from 'react';
import cal_img from '../../assets/ri_calendar-line.png'
import { ToastContainer } from "react-toastify";


const CustomerTicket = ({TicketPromise}) => {

  const ticketData = use(TicketPromise);
  console.log(ticketData);


  const [tickets, setTickets] = useState(ticketData);
  const [inProgressTickets, setInProgressTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);


  const handleTicketClick = (ticket) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    setInProgressTickets((prev) => [...prev,ticket]);
     const handleTicketClick = (ticket) => {
    // Prevent duplicate entries in Task Status
    if (!inProgressTickets.find((t) => t.id === ticket.id)) {
      setInProgressTickets((prev) => [...prev, ticket]);
    }
  };
  };

  const handleComplete = (ticket) => {
    setInProgressTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    setResolvedTickets((prev) => [...prev, {...ticket, status: "Resolved"}]);
  };


  return (
  
    <div className="p-6 bg-gray-100 min-h-screen max-w-[1200px] mx-auto">
      {/* Top Summary Section */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-6 rounded-xl shadow-lg  items-center justify-center">
          <h2 className="text-4xl font-bold text-center ">In-Progress</h2> 
            <p className="text-6xl font-bold mt-2 text-center">{inProgressTickets.length}</p>
        </div>
        <div className="bg-gradient-to-r from-[#54CF68] to-[#00827A] text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-center">Resolved</h2>
          <p className="text-6xl font-bold mt-2 text-center">{resolvedTickets.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Section: Tickets */}
        <div className="col-span-2">
          <h2 className="text-2xl font-bold mb-4">Customer Tickets</h2>
          <div className="grid grid-cols-2 gap-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => handleTicketClick(ticket)}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-md">{ticket.title}</h3>
                  
                  
                    <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold
                      ${
                        ticket.status === "Open"
                          ? "bg-green-100 text-green-600"
                          : ticket.status === "In Progress"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-green-600 text-white"
                      }`}
                  >
                    
                    {ticket.status}
                  </span>
                  
                </div>
                <p className="text-sm text-gray-600 mt-2">{ticket.description}</p>

                <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                  <p className={`font-bold 
                    ${
                      ticket.priority === "High"
                        ? "text-red-500"
                        : ticket.priority === "Medium"
                        ? "text-yellow-500"
                        : "text-green-500"
                    }`}
                  >
                    {ticket.priority}
                  </p>
                  <p className='font-bold text-xl'>{ticket.customer_name}</p>
                  <div className='flex gap-1 items-center'>
                    <img src={cal_img} alt="" />
                  <p>{ticket.created_at}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      

{/* Right Sidebar: Task Status */}
        <div>
          <h2 className="text-xl font-bold mb-4">Task Status</h2>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            {inProgressTickets.length === 0 ? (
              <p className="text-gray-500">
                Select a ticket to add to Task Status
              </p>
            ) : (
              inProgressTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-3 rounded-lg shadow-sm mb-2 bg-gray-50 "
                >
                  <h2 className="font-bold text-md">{ticket.title}</h2>
                  <button
                    onClick={() => handleComplete(ticket)}
                    className="bg-green-500 text-white py-1 px-3 rounded-lg text-xl hover:bg-green-600 w-full"
                    
                  >
                    Complete
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Resolved Section */}
          <h3 className="mt-4 font-semibold">Resolved Task</h3>
          <div className="bg-white p-4 rounded-lg shadow-sm mt-2">
            {resolvedTickets.length === 0 ? (
              <p className="text-sm text-gray-400">No resolved tasks yet.</p>
            ) : (
              resolvedTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-2 mb-2 rounded-md bg-gray-100 text-green-700"
                >
                  ✅ {ticket.title}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  

  );
};



export default CustomerTicket;


