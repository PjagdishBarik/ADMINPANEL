// Import React hooks and Card component
import { useState, useEffect } from "react";
import Card from "../component/Card";

const Dashboard = () => {

  // State for animated numbers in cards
  const [animatedValues, setAnimatedValues] = useState({
    jobs: 0,
    applications: 0,
    reports: 0,
    cases: 0
  });

  // Target values for animation
  const targetValues = {
    jobs: 10,
    applications: 20,
    reports: 8,
    cases: 5
  };

  // Animate numbers using interval
  useEffect(() => {
    const interval = setInterval(() => {

      // Increment values gradually until reaching target
      setAnimatedValues(prev => ({
        jobs: prev.jobs < targetValues.jobs ? prev.jobs + 1 : targetValues.jobs,
        applications: prev.applications < targetValues.applications ? prev.applications + 1 : targetValues.applications,
        reports: prev.reports < targetValues.reports ? prev.reports + 1 : targetValues.reports,
        cases: prev.cases < targetValues.cases ? prev.cases + 1 : targetValues.cases
      }));

    }, 100); // speed of animation

    // Cleanup interval on unmount
    return () => clearInterval(interval);

  }, [targetValues.applications, targetValues.cases, targetValues.jobs, targetValues.reports]);

  // Recent activity data
  const activities = [
    { icon: "👤", text: "New job application received", time: "2 min ago", color: "blue" },
    { icon: "🚨", text: "Crime report status updated", time: "15 min ago", color: "red" },
    { icon: "💼", text: "New job vacancy posted", time: "1 hour ago", color: "green" },
    { icon: "✅", text: "Application moved to interview", time: "2 hours ago", color: "purple" }
  ];

  // Quick stats data
  const stats = [
    { label: "Open Positions", value: 7, percentage: 70, color: "blue" },
    { label: "Pending Applications", value: 12, percentage: 48, color: "green" },
    { label: "Solved Cases", value: 3, percentage: 37, color: "red" },
    { label: "Active Investigations", value: 5, percentage: 62, color: "purple" }
  ];

  return (
    // Main container
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ================= HEADER ================= */}
      <div className="text-center lg:text-left">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2 animate-fade-in">
          Dashboard Overview
        </h1>
        <p className="text-lg text-gray-600 animate-fade-in-delay">
          Welcome back! Here's what's happening in your admin panel.
        </p>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Card 1 */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Card title="Total Jobs" value={animatedValues.jobs} icon="💼" color="blue" />
        </div>

        {/* Card 2 */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Card title="Applications" value={animatedValues.applications} icon="📄" color="green" />
        </div>

        {/* Card 3 */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Card title="Crime Reports" value={animatedValues.reports} icon="🚨" color="red" />
        </div>

        {/* Card 4 */}
        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Card title="Active Cases" value={animatedValues.cases} icon="🔍" color="purple" />
        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* ===== RECENT ACTIVITIES ===== */}
        <div className="xl:col-span-2 animate-slide-up" style={{ animationDelay: '0.5s' }}>

          <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">

            {/* Header */}
            <div className="bg-linear-to-r from-blue-600 to-purple-600 p-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📈</span>
                Recent Activities
              </h2>
              <p className="text-blue-100 mt-1">Latest updates and notifications</p>
            </div>

            {/* Activity List */}
            <div className="p-6">
              <div className="space-y-4">

                {/* Loop activities */}
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full bg-${activity.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                      <span className="text-xl">{activity.icon}</span>
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{activity.text}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>

                    {/* Indicator dot */}
                    <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors duration-200"></div>

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== QUICK STATS ===== */}
        <div className="animate-slide-up" style={{ animationDelay: '0.7s' }}>

          <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">

            {/* Header */}
            <div className="bg-linear-to-r from-green-600 to-teal-600 p-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📊</span>
                Quick Stats
              </h2>
              <p className="text-green-100 mt-1">Performance metrics</p>
            </div>

            {/* Stats List */}
            <div className="p-6">
              <div className="space-y-6">

                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2">

                    {/* Label + value */}
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{stat.label}</span>
                      <span className={`font-bold text-${stat.color}-600 text-lg`}>
                        {stat.value}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full bg-linear-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: `${stat.percentage}%`,
                          animationDelay: `${0.8 + index * 0.1}s`
                        }}
                      ></div>
                    </div>

                    {/* Percentage text */}
                    <p className="text-sm text-gray-500">
                      {stat.percentage}% completion
                    </p>

                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= EXTRA SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up" style={{ animationDelay: '0.9s' }}>

        {/* Monthly Overview */}
        <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 p-6">

          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">📅</span>
            Monthly Overview
          </h3>

          {/* Overview items */}
          <div className="space-y-4">

            {/* Job postings */}
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="font-medium text-gray-700">Job Postings</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-blue-200 rounded-full h-2">
                  <div className="w-3/4 bg-blue-500 h-2 rounded-full"></div>
                </div>
                <span className="text-blue-600 font-bold">15</span>
              </div>
            </div>

            {/* Applications */}
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-gray-700">Applications</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-green-200 rounded-full h-2">
                  <div className="w-4/5 bg-green-500 h-2 rounded-full"></div>
                </div>
                <span className="text-green-600 font-bold">42</span>
              </div>
            </div>

            {/* Reports */}
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="font-medium text-gray-700">Reports Filed</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-red-200 rounded-full h-2">
                  <div className="w-2/3 bg-red-500 h-2 rounded-full"></div>
                </div>
                <span className="text-red-600 font-bold">8</span>
              </div>
            </div>

          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 p-6">

          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            System Health
          </h3>

          {/* Health cards */}
          <div className="grid grid-cols-2 gap-4">

            {/* Server */}
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-3xl mb-2">🟢</div>
              <p className="font-semibold text-green-700">Server Status</p>
              <p className="text-sm text-green-600">Online</p>
            </div>

            {/* Database */}
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl mb-2">📊</div>
              <p className="font-semibold text-blue-700">Database</p>
              <p className="text-sm text-blue-600">Healthy</p>
            </div>

            {/* Security */}
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-3xl mb-2">🔒</div>
              <p className="font-semibold text-purple-700">Security</p>
              <p className="text-sm text-purple-600">Protected</p>
            </div>

            {/* Performance */}
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-3xl mb-2">⚡</div>
              <p className="font-semibold text-orange-700">Performance</p>
              <p className="text-sm text-orange-600">Optimal</p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;