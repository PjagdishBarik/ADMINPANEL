import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { crimes } from "../data/crimeData";

const EditCrime = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const crime = crimes.find(c => c.id === Number(id));

  // Prevent crash
  if (!crime) {
    return <h2 className="text-red-500 text-center mt-10">Case not found</h2>;
  }

  const [status, setStatus] = useState(crime.status);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Update status (frontend only)
    crime.status = status;

    alert("Status updated successfully!");

    navigate("/crime");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-xl font-bold mb-4">Update Case Status</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-3 border rounded"
        >
          <option>Case in Progress</option>
          <option>Investigation</option>
          <option>Case Solved</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
          Save
        </button>

      </form>
    </div>
  );
};

export default EditCrime;