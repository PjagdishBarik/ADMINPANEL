import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { applications } from "../data/applicationsData";

const EditApplication = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const app = applications.find(a => a.id === Number(id));

  if (!app) {
    return <h2 className="text-red-500 text-center mt-10">Application not found</h2>;
  }

  const [status, setStatus] = useState(app.status);

  const handleSubmit = (e) => {
    e.preventDefault();

    app.status = status; // update (frontend only)

    alert("Status updated!");
    navigate("/applications");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-xl font-bold mb-4">Update Application Status</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-3 border rounded"
        >
          <option>Resume Shortlisted</option>
          <option>Accepted</option>
          <option>Rejected</option>
          <option>Round 1</option>
          <option>Round 2</option>
          <option>Round 3</option>
          <option>Selected</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
          Save
        </button>

      </form>
    </div>
  );
};

export default EditApplication;