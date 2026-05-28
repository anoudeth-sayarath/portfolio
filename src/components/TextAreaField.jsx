export default function TextAreaField({ label, name, value, onChange, placeholder, rows = 5 }) {
  return (
    <div className="mb-6">
      <label className="block text-gray-300 font-semibold mb-2">
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 bg-dark-bg border border-dark-border text-white rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-600 focus:ring-opacity-50 transition duration-300 resize-none"
      ></textarea>
    </div>
  )
}
