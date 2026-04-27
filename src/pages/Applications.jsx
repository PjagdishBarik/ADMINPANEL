import { applications } from "../data/applicationsData";

const Applications = () => {
  const getStatusColor = (status) => {
    const colors = {
      "Resume Shortlisted": "bg-yellow-100 text-yellow-800",
      "Accepted": "bg-green-100 text-green-800",
      "Rejected": "bg-red-100 text-red-800",
      "Round 1": "bg-blue-100 text-blue-800",
      "Round 2": "bg-purple-100 text-purple-800",
      "Round 3": "bg-indigo-100 text-indigo-800",
      "Selected": "bg-emerald-100 text-emerald-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    const icons = {
      "Resume Shortlisted": "📄",
      "Accepted": "✅",
      "Rejected": "❌",
      "Round 1": "1️⃣",
      "Round 2": "2️⃣",
      "Round 3": "3️⃣",
      "Selected": "🎉"
    };
    return icons[status] || "📋";
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Job Applications Tracking</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Applicant</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Position</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Applied Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-semibold text-gray-800">{app.name}</div>
                      <div className="text-sm text-gray-500">{app.email}</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{app.position}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                      <span className="mr-1">{getStatusIcon(app.status)}</span>
                      {app.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{app.appliedDate}</td>
                  <td className="py-4 px-4">
                    <div className="flex space-x-2">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors duration-200">
                        View
                      </button>
                      <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors duration-200">
                        Update Status
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Application Pipeline</h2>
        <div className="flex flex-wrap gap-4">
          {["Resume Shortlisted", "Accepted/Rejected", "Round 1", "Round 2", "Round 3", "Selected"].map((stage, index) => (
            <div key={stage} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${getStatusColor(stage)}`}>
                  {index + 1}
                </div>
                <span className="text-sm mt-2 text-center">{stage}</span>
              </div>
              {index < 5 && <div className="w-8 h-0.5 bg-gray-300 mx-2 -mt-5"></div>}
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm text-gray-600">
          Rejected applications are removed from the pipeline.
        </div>
      </div>
    </div>
  );
};

export default Applications;