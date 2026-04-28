import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Jobs = () => {

  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    salary: "",
    type: "",
    status: "Open"
  });

  // ✅ LOAD JOBS (FIXED)
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs"));

    if (!storedJobs || storedJobs.length === 0) {

      const defaultJobs = [
        { id: 1, title: "Fullstack Engineer", location: "Hybrid", status: "Open", type: "Full-time", salary: "₹70,000 - ₹90,000" },
        { id: 2, title: "Frontend Developer", location: "Bhubaneswar", status: "Open", type: "Full-time", salary: "₹50,000 - ₹70,000" },
        { id: 3, title: "Backend Developer", location: "Remote", status: "Closed", type: "Full-time", salary: "₹60,000 - ₹80,000" },
        { id: 4, title: "UI/UX Designer", location: "Bhubaneswar", status: "Open", type: "Contract", salary: "₹40,000 - ₹60,000" },
        { id: 5, title: "DevOps Engineer", location: "Hybrid", status: "Open", type: "Full-time", salary: "₹70,000 - ₹90,000" },
        { id: 6, title: "Digital Marketing", location: "Hybrid", status: "Open", type: "Full-time", salary: "₹70,000 - ₹90,000" }
      ];

      localStorage.setItem("jobs", JSON.stringify(defaultJobs));
      setJobs(defaultJobs);

    } else {
      setJobs(storedJobs);
    }
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // ✅ ADD JOB (FIXED)
  const handleAddJob = (e) => {
    e.preventDefault();

    const existingJobs = JSON.parse(localStorage.getItem("jobs")) || [];

    const newJob = {
      id: Date.now(), // ✅ unique
      ...formData
    };

    const updatedJobs = [...existingJobs, newJob];

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    setJobs(updatedJobs);

    setFormData({
      title: "",
      location: "",
      salary: "",
      type: "",
      status: "Open"
    });

    setShowForm(false);
  };

  // ✅ DELETE
  const handleDelete = (id) => {
    if (window.confirm("Delete this job?")) {
      const updated = jobs.filter(job => job.id !== id);
      setJobs(updated);
      localStorage.setItem("jobs", JSON.stringify(updated));
    }
  };

  // Status color
  const getStatusColor = (status) => {
    return status === "Open"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800";
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:items-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Job Vacancies
        </h1>

        <button
          onClick={() => setShowForm(prev => !prev)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold"
        >
          + Add New Job
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border">

          <h2 className="text-xl font-bold mb-4">Add New Job</h2>

          <form onSubmit={handleAddJob} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <input name="title" value={formData.title} onChange={handleChange}
                placeholder="Job Title" className="p-3 border rounded-xl" required />

              <input name="location" value={formData.location} onChange={handleChange}
                placeholder="Location" className="p-3 border rounded-xl" required />

              <input name="salary" value={formData.salary} onChange={handleChange}
                placeholder="Salary" className="p-3 border rounded-xl" required />

              <input name="type" value={formData.type} onChange={handleChange}
                placeholder="Job Type" className="p-3 border rounded-xl" required />

            </div>

            <select name="status" value={formData.status} onChange={handleChange}
              className="w-full p-3 border rounded-xl">
              <option>Open</option>
              <option>Closed</option>
            </select>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="bg-green-600 text-white px-5 py-2 rounded-xl">
                Save
              </button>

              <button type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-400 text-white px-5 py-2 rounded-xl">
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* JOB CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {jobs.map(job => (
          <div key={job.id} className="bg-white p-5 rounded-xl shadow-lg">

            <div className="flex justify-between mb-3">
              <h3 className="font-bold text-lg">{job.title}</h3>
              <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(job.status)}`}>
                {job.status}
              </span>
            </div>

            <p>📍 {job.location}</p>
            <p>💰 {job.salary}</p>
            <p>⏰ {job.type}</p>

            <div className="flex flex-col sm:flex-row gap-2 mt-4">

              <button
                onClick={() => navigate(`/jobs/${job.id}`)}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg"
              >
                View
              </button>

              <button
                onClick={() => navigate(`/jobs/edit/${job.id}`)}
                className="flex-1 bg-green-500 text-white py-2 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(job.id)}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Jobs;