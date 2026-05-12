import React from 'react'

const analytics = () => {
  const metrics = [
  {
    title: "Total Bookings",
    value: "$12,450",
    change: "+15%",
    isPositive: true,
  },
  {
    title: "Active Workers",
    value: "$2,340",
    change: "+8%",
    isPositive: true,
  },
  {
    title: "Pending Requests",
    value: "$185",
    change: "-5%",
    isPositive: false,
  },
  {
    title: "Cancelled Bookings",
    value: "$72",
    change: "+12%",
    isPositive: true,
  },
  {
    title: "New Users",
    value: "$1,120",
    change: "+20%",
    isPositive: true,
  },
  {
    title: "Revenue Generated",
    value: "₹4,85,000",
    change: "+18%",
    isPositive: true,
  },
  {
    title: "Average Rating",
    value: "$4.8",
    change: "+3%",
    isPositive: true,
  },
  {
    title: "Support Tickets",
    value: "$43",
    change: "-10%",
    isPositive: false,
  }]

  return (
    <div className='min-h-screen bg-linear-to-br from-gray-50 to-blue-50 p-8'>
      <div className='max-w-7xl mx-auto bg-white rounded-lg shadow-xl p-8'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>Analytics Dashboard</h1>

        {/* Overview Metrics section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          {metrics.map((metric,index)=>(
            <div key={index} className={`flex justify-between items-center bg-white rounded-lg shadow-md p-6 border-l-4 ${metric.isPositive?'border-green-500':'border-red-500'}`}>
              <div>
                <h3 className='text-xl font-semibold text-gray-700'>{metric.title}</h3>
                <p className='text-lg text-gray-600 mt-2'>{metric.value}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm mt-2 ${metric.isPositive?'text-green-600': 'text-red-600'}`}>{metric.change}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section (Placeholder For Graph) */}
        <div className='mb-8'>
          <h2 className='text-xl font-semibold text-gray-700 mb-4 '>Website Traffic</h2>

          <div className="bg-gray-100 rounded-lg h-72">Charts Placeholder</div>
        </div>

        <div className='mb-8'>
          <h2 className='text-xl font-semibold text-gray-700 mb-4 '>Website Traffic</h2>

          <div className="bg-gray-100 rounded-lg h-72">Charts Placeholder</div>
        </div>
      {/* recent Activities */}
      <div className='mb-8'>
        <h2 className='text-xl font-semibold text-gray-700 mb-4'> Recent Activities</h2>

        <ul className='space-y-4'>
          <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
            <div>
              <h3 className='text-lg font-semibold text-gray-700'> User Registration</h3>
              <p className='text-sm text-gray-600'>New user signed up on 2026-02-16</p>
            </div>
            <div>
              <p className='text-sm text-gray-500'>+10 Users</p>
            </div>
          </li>


          <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
            <div>
              <h3 className='text-lg font-semibold text-gray-700'>Sales Increase</h3>
              <p className='text-sm text-gray-600'>Sales grew by 12% on 2025-02-14</p>
            </div>
            <div>
              <p className='text-sm text-gray-500'>+$15,000</p>
            </div>
          </li>

          <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
            <div>
              <h3 className='text-lg font-semibold text-gray-700'>Website Traffic Surge</h3>
              <p className='text-sm text-gray-600'>Traffic increased by 8% on 2025-02-13</p>
            </div>
            <div>
              <p className='text-sm text-gray-500'>+200 Visits</p>
            </div>
          </li>
         
         
        </ul>
      </div>
      </div>


      
    </div>
  )
}

export default analytics