import { useState } from "react";
import { crimes } from "../data/crimeData";
import { useNavigate } from "react-router-dom";

const CrimeReports = () => {

  const navigate = useNavigate(); //  FIXED (inside component)

  // Form state
  const [formData, setFormData] = useState({
    crimeType: "",
    name: "",
    description: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // (rest of your code unchanged...)

  // Return Tailwind classes based on case status
  const getStatusColor = (status) => {
    const colors = {
      "Case in Progress": "bg-yellow-100 text-yellow-800",
      "Investigation": "bg-blue-100 text-blue-800",
      "Case Solved": "bg-green-100 text-green-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  // Return emoji icon based on status
  const getStatusIcon = (status) => {
    const icons = {
      "Case in Progress": "⏳",
      "Investigation": "🔍",
      "Case Solved": "✅"
    };
    return icons[status] || "🚨";
  };

  // Handle input changes and update form state
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Update form data
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Remove error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    // Check required fields
    if (!formData.crimeType.trim()) {
      newErrors.crimeType = "Please select a crime type";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone validation (must be 10 digits)
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    // Set errors
    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Stop if validation fails
    if (!validateForm()) {
      return;
    }

    // Show loading state
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      alert("Cyber crime report submitted successfully!");

      // Reset form after submit
      setFormData({
        crimeType: "",
        name: "",
        description: "",
        email: "",
        phone: ""
      });

      setIsSubmitting(false);
    }, 1000);
  };

  return (
    // Main container with responsive padding
    <div className="space-y-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header section */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <h1 className="text-3xl font-bold text-gray-800">Cyber Crime Reports</h1>

        {/* Report button */}
        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-semibold transition duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-sm hover:shadow-lg">
          <span>🚨</span>
          <span>Report a Cyber Crime</span>
        </button>
      </div>

      {/* Crime cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Loop through crimes */}
        {crimes.map(crime => (
          <div key={crime.id} className="bg-white p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-xl">

            {/* Title + status */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-800">{crime.title}</h3>

              {/* Status badge */}
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(crime.status)}`}>
                <span className="mr-1">{getStatusIcon(crime.status)}</span>
                {crime.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-4">{crime.description}</p>

            {/* Reporter + date */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-gray-500 text-sm">
                <span className="mr-2">👤</span>
                {crime.reporter}
              </div>

              <div className="flex items-center text-gray-500 text-sm">
                <span className="mr-2">📅</span>
                {crime.reportedDate}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex space-x-2">
            <button
  onClick={() => navigate(`/crime/${crime.id}`)} // go to details page
  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
>
  View Details
</button>

<button
  onClick={() => navigate(`/crime/edit/${crime.id}`)} // go to edit page
  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
>
  Update Status
</button>
            </div>

          </div>
        ))}
      </div>

      {/* Report form section */}
      <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300">

        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Report a New Cyber Crime
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* First row inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Crime type dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Crime Type *</label>

              <select
                name="crimeType"
                value={formData.crimeType}
                onChange={handleInputChange}
                className={`w-full p-4 border border-transparent rounded-2xl bg-slate-50 transition-all duration-200 focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.crimeType ? "ring-2 ring-red-500" : ""
                } hover:shadow-lg`}
              >
                <option value="">Select crime type</option>
                <option>Online Fraud</option>
                <option>Phishing Attack</option>
                <option>Identity Theft</option>
                <option>Cyberbullying</option>
                <option>Hacking</option>
                <option>Other</option>
              </select>

              {/* Error message */}
              {errors.crimeType && <p className="text-red-500 text-sm mt-1">{errors.crimeType}</p>}
            </div>

            {/* Name input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full p-4 border border-transparent rounded-2xl bg-slate-50 transition-all duration-200 focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.name ? "ring-2 ring-red-500" : ""
                } hover:shadow-lg`}
                placeholder="Enter your name"
              />

              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
          </div>

          {/* Description textarea */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>

            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className={`w-full p-4 border rounded-2xl transition-all duration-200 focus:ring-2 ${
                errors.description ? "border-red-500" : "border-gray-300"
              } hover:border-slate-400 shadow-sm hover:shadow-md min-h-40`}
              placeholder="Describe the cyber crime incident in detail..."
            ></textarea>

            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>

          {/* Email + phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full p-4 border border-transparent rounded-2xl bg-slate-50 transition-all duration-200 focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.email ? "ring-2 ring-red-500" : ""
                } hover:shadow-lg`}
                placeholder="your.email@example.com"
              />

              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>

              <input
                type="tel"
                name="phone"
                inputMode="numeric"
                maxLength={10}
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full p-4 border border-transparent rounded-2xl bg-slate-50 transition-all duration-200 focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.phone ? "ring-2 ring-red-500" : ""
                } hover:shadow-lg`}
                placeholder="Enter 10 digit phone"
              />

              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 px-6 rounded-2xl font-semibold transition-all duration-200 ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed shadow-none"
                : "bg-red-600 hover:bg-red-700 hover:-translate-y-0.5 shadow-lg"
            } text-white`}
          >
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CrimeReports;