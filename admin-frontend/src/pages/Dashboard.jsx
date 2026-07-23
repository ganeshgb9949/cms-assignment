import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">CMS Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold">Total Pages</h2>
          <p className="text-4xl mt-4 font-bold text-blue-600">2</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold">Create Page</h2>

          <Link to="/create-page">
            <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg">
              Create
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold">Manage Pages</h2>

          <Link to="/pages">
            <button className="mt-5 bg-green-600 text-white px-4 py-2 rounded-lg">
              Open
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;