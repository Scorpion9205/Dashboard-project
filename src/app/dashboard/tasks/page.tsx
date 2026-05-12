

const tasks = () => {
  const tasks = [
  {
    id: 1,
    title: "Design landing page",
    description: "Create a modern responsive landing page for the platform.",
    status: "In Progress",
    dueDate: "2026-05-15",
  },
  {
    id: 2,
    title: "Setup authentication",
    description: "Implement login and signup using JWT authentication.",
    status: "Pending",
    dueDate: "2026-05-18",
  },
  {
    id: 3,
    title: "Database schema creation",
    description: "Design PostgreSQL schema for users, workers, and bookings.",
    status: "Completed",
    dueDate: "2026-05-10",
  },
  {
    id: 4,
    title: "Implement rate limiting",
    description: "Protect authentication APIs from spam requests.",
    status: "In Progress",
    dueDate: "2026-05-20",
  },
  {
    id: 5,
    title: "Worker profile module",
    description: "Develop profile pages for workers with skills and ratings.",
    status: "Pending",
    dueDate: "2026-05-22",
  },
  {
    id: 6,
    title: "Add booking system",
    description: "Create booking flow with availability checks.",
    status: "Pending",
    dueDate: "2026-05-25",
  },
  {
    id: 7,
    title: "Integrate Google Maps",
    description: "Enable location-based worker search functionality.",
    status: "In Progress",
    dueDate: "2026-05-27",
  },
  {
    id: 8,
    title: "Setup Redis caching",
    description: "Cache frequently accessed worker and booking data.",
    status: "Pending",
    dueDate: "2026-05-28",
  },
  {
    id: 9,
    title: "Build admin dashboard",
    description: "Create admin panel for managing users and workers.",
    status: "Pending",
    dueDate: "2026-05-30",
  },
  {
    id: 10,
    title: "Payment gateway integration",
    description: "Integrate Razorpay for secure online payments.",
    status: "Pending",
    dueDate: "2026-06-02",
  },
];
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Tasks</h1>

        {/* Tasks list Section */}
        <section className="space-y-6">
          {tasks.map(task=>(
            <div key={task.id} 
            className="flex items-center justify-between bg-white rounded-lg shadow-md p-6 border-l-4"
            style ={{
              borderColor: task.status === 'Completed'?'green':task.status === 'In Progress'?'yellow':'red'
            }}>
              <div className="flex flex-col">
                <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>
                <p className="text-sm text-gray-600 mt-2">{task.description}</p>
                <p className="text-sm text-gray-600 mt-2"> Due Date: {task.dueDate}</p>
              </div>
              <section className="flex space-x-4">
                <span className={`px-4 py-3 text-center text-sm rounded-full ${task.status==='Completed'? 'bg-green-100 text-green-600': task.status==='In Progress'?'bg-yellow-100 text-yellow-600':'bg-red-100 text-red-600'}`}>{task.status}</span>

                {/* Buttons */}
                <button
                className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Edit</button>

                {task.status!=="Completed" && (
                  <button
                 className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors" >Mark as Complete</button>
                )}
                <button
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Delete</button>
              </section>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export default tasks