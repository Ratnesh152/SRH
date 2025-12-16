import { API_URL } from '../../../config';

export default function ContactManagement({ contacts, fetchContacts }) {
  const handleContactDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/contact/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Message deleted successfully');
        fetchContacts();
      }
    } catch (error) {
      alert('Error deleting message');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Contact Messages</h3>
      <div className="space-y-3">
        {contacts.map((contact) => (
          <div key={contact._id} className="border p-4 rounded">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="font-semibold text-lg">{contact.name}</p>
                <p className="text-sm text-gray-600">{contact.email} | {contact.phone}</p>
                <p className="text-xs text-gray-500">{new Date(contact.createdAt).toLocaleString()}</p>
              </div>
              <button onClick={() => handleContactDelete(contact._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
            <p className="text-gray-700 mt-2 p-3 bg-gray-50 rounded">{contact.message}</p>
          </div>
        ))}
        {contacts.length === 0 && <p className="text-gray-500 text-center py-8">No messages yet</p>}
      </div>
    </div>
  );
}
