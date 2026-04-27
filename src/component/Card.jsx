const Card = ({ title, value, icon, color = "blue" }) => {
  const colorClasses = {
    blue: "bg-gradient-to-r from-blue-500 to-blue-600",
    green: "bg-gradient-to-r from-green-500 to-green-600",
    red: "bg-gradient-to-r from-red-500 to-red-600",
    purple: "bg-gradient-to-r from-purple-500 to-purple-600"
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg text-white ${colorClasses[color]} hover:shadow-xl transition duration-300 transform hover:scale-105`}>      
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold opacity-90">{title}</h2>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        {icon && <div className="text-4xl opacity-80">{icon}</div>}
      </div>
    </div>
  );
};

export default Card;