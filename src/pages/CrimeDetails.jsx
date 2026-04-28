import { useParams } from "react-router-dom";
import { crimes } from "../data/crimeData";

const CrimeDetails = () => {

  const { id } = useParams();

  // Find crime report by ID
  const crime = crimes.find(c => c.id === Number(id));

  // Prevent blank page
  if (!crime) {
    return <h2 className="text-red-500 text-center mt-10">Case not found</h2>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

      <h1 className="text-2xl font-bold mb-4">{crime.title}</h1>

      <p className="mb-2"><b>Status:</b> {crime.status}</p>
      <p className="mb-2"><b>Description:</b> {crime.description}</p>
      <p className="mb-2"><b>Reporter:</b> {crime.reporter}</p>
      <p className="mb-2"><b>Date:</b> {crime.reportedDate}</p>

    </div>
  );
};

export default CrimeDetails;