export default function EnquiryStats({ enquiryList }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-6">Admission Enquiries Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow p-6 border border-blue-200">
          <p className="text-gray-700 text-sm font-medium mb-2">Total Enquiries</p>
          <p className="text-4xl font-bold text-blue-600">{enquiryList.length}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg shadow p-6 border border-yellow-200">
          <p className="text-gray-700 text-sm font-medium mb-2">Pending</p>
          <p className="text-4xl font-bold text-yellow-600">{enquiryList.filter(e => (e.status || 'pending') === 'pending').length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow p-6 border border-purple-200">
          <p className="text-gray-700 text-sm font-medium mb-2">Contacted</p>
          <p className="text-4xl font-bold text-purple-600">{enquiryList.filter(e => e.status === 'contacted').length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow p-6 border border-green-200">
          <p className="text-gray-700 text-sm font-medium mb-2">Admitted</p>
          <p className="text-4xl font-bold text-green-600">{enquiryList.filter(e => e.status === 'admitted').length}</p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg shadow p-6 border border-red-200">
          <p className="text-gray-700 text-sm font-medium mb-2">Rejected</p>
          <p className="text-4xl font-bold text-red-600">{enquiryList.filter(e => e.status === 'rejected').length}</p>
        </div>
      </div>
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-gray-700 text-sm">
          <i className="fas fa-info-circle text-blue-600 mr-2"></i>
          For detailed enquiry management, please contact the Enquiry Manager.
        </p>
      </div>
    </div>
  );
}
