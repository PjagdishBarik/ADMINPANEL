const Navbar = () => {
  return (
    <div className="bg-white shadow-lg p-4 flex justify-between items-center border-b border-gray-200">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-sm text-gray-500">CRCCF, Administrator</p>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200">
            <span className="text-gray-600">🔔</span>
          </button>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">5</span>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-linear-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            A
          </div>
          <div>
            <p className="font-semibold text-gray-800">Admin</p>
            <p className="text-sm text-gray-500">Super User</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;