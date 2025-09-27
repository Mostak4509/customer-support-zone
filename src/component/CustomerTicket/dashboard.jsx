
// import React from 'react';

// // const dashboard = () => {
// //   return (
// //     <div>
      
// //     </div>
// //   );
// // };

// export default dashboard;

import React from "react";

const Dashboard = ({ tickets }) => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Top Summary Section */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold">In-Progress</h2>
          <p className="text-4xl font-bold mt-2">0</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold">Resolved</h2>
          <p className="text-4xl font-bold mt-2">0</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Section: Tickets */}
        <div className="col-span-2">
          <h2 className="text-xl font-bold mb-4">Customer Tickets</h2>
          <div className="grid grid-cols-2 gap-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-md">{ticket.title}</h3>
                  {/* Status Badge */}
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold
                      ${
                        ticket.status === "Open"
                          ? "bg-green-100 text-green-600"
                          : ticket.status === "In-Progress"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-gray-200 text-gray-600"
                      }`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">{ticket.description}</p>

                <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                  <p className={`font-bold 
                    ${
                      ticket.priority === "HIGH PRIORITY"
                        ? "text-red-500"
                        : ticket.priority === "MEDIUM PRIORITY"
                        ? "text-yellow-500"
                        : "text-green-500"
                    }`}
                  >
                    {ticket.priority}
                  </p>
                  <p>{ticket.customer}</p>
                  <p>{ticket.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div>
          <h2 className="text-xl font-bold mb-4">Task Status</h2>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-gray-500">Select a ticket to add to Task Status</p>
            <h3 className="mt-4 font-semibold">Resolved Task</h3>
            <p className="text-sm text-gray-400">No resolved tasks yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
