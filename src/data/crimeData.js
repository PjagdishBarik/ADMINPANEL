// Array of cyber crime reports (mock data)
export const crimes = [
  {
    id: 1, // Unique case ID

    title: "Online Fraud", // Type of crime

    description: "Reported fraudulent transaction on banking app", // Details of incident

    status: "Investigation", // Current case status

    reportedDate: "2023-10-01", // Date when case was reported

    reporter: "John Doe" // Person who reported the case
  },
  {
    id: 2,
    title: "Phishing Attack",
    description: "Received suspicious email with malware link",
    status: "Case Solved", // Case completed
    reportedDate: "2023-09-15",
    reporter: "Jane Smith"
  },
  {
    id: 3,
    title: "Identity Theft",
    description: "Personal information stolen from social media",
    status: "Case in Progress", // Ongoing case
    reportedDate: "2023-10-10",
    reporter: "Bob Johnson"
  }
];