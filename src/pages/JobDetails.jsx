import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const JobDetails = () => {

  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const found = storedJobs.find(j => j.id === Number(id));
    setJob(found);
  }, [id]);

  if (!job) {
    return <h2 className="text-red-500 text-xl">Job not found</h2>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-xl">

      <h1 className="text-2xl font-bold mb-4">{job.title}</h1>

      <p><b>Location:</b> {job.location}</p>
      <p><b>Salary:</b> {job.salary}</p>
      <p><b>Type:</b> {job.type}</p>
      <p><b>Status:</b> {job.status}</p>

    </div>
  );
};

export default JobDetails;