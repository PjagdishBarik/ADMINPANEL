import { useParams } from "react-router-dom";
import { applications } from "../data/applicationsData";

const ApplicationDetails = () => {

  const { id } = useParams();

  const app = applications.find(a => a.id === Number(id));

  if (!app) {
    return <h2 className="text-red-500 text-center mt-10">Application not found</h2>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-2xl font-bold mb-4">{app.name}</h1>

      <p><b>Email:</b> {app.email}</p>
      <p><b>Position:</b> {app.position}</p>
      <p><b>Status:</b> {app.status}</p>
      <p><b>Applied Date:</b> {app.appliedDate}</p>

    </div>
  );
};

export default ApplicationDetails;