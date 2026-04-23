const DashboardPage = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Welcome</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {['Total', 'Active', 'Pending'].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
