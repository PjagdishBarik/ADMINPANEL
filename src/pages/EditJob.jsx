import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { jobs } from "../data/jobsData";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find(j => j.id === parseInt(id));

  const [formData, setFormData] = useState({
    title: job?.title || "",
    location: job?.location || "",
    salary: job?.salary || "",
    type: job?.type || "",
    status: job?.status || ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Update job (frontend only)
    Object.assign(job, formData);

    alert("Job updated successfully!");
    navigate("/jobs");
  };

  if (!job) return <h2>Job not found</h2>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Job</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Job Title"
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Location"
        />

        <input
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Salary"
        />

        <input
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Job Type"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-3 border rounded"
        >
          <option>Open</option>
          <option>Closed</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Save Changes
        </button>

      </form>
    </div>
  );
};

export default EditJob;