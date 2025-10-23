const Input = ({ label, type = 'text', placeholder, value, onChange, icon: Icon }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-2 text-gray-700">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border rounded-lg transition-all duration-200
            bg-white border-gray-300 text-gray-900 placeholder-gray-400
            focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>
    </div>
  );
};

export default Input;
