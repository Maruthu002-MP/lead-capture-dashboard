import { useEffect, useState } from 'react';
import axios from 'axios';


const LeadList = () => {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null); // Modal-ku

  // Data-va fetch panna function
  const fetchLeads = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/leads');
      // Verify data is an array before setting
      if (Array.isArray(res.data)) {
        setLeads(res.data);
      }
    } catch (err) {
      console.error("Error fetching leads");
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  // Helper function for Source Colors (Luxury Touch)
  const getSourceColor = (source) => {
    switch (source) {
      case 'Instagram': return 'bg-pink-100 text-pink-700';
      case 'Website': return 'bg-blue-100 text-blue-700';
      case 'Referral': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="mt-10 p-6 bg-white rounded-3xl shadow-2xl border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Recent Leads</h2>
        <button onClick={fetchLeads} className="text-sm bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition shadow-md">
          Refresh List
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-gray-100 text-gray-400 uppercase text-xs tracking-widest">
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Source</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50 transition duration-200">
                  <td className="p-4 font-bold text-gray-800">{lead.name}</td>
                  <td className="p-4 text-gray-600 font-medium">{lead.email}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${getSourceColor(lead.source)}`}>
                      {lead.source}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-xs font-medium">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => setSelectedLead(lead)}
                      className="text-black border border-gray-200 bg-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-400">No leads found yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- LUXURY MODAL --- */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 relative">
            <div className="bg-black p-6 text-white flex justify-between items-center">
              <div>
                 <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Lead Details</p>
                 <h3 className="text-xl font-bold">{selectedLead.name}</h3>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-2xl hover:text-gray-400 transition">&times;</button>
            </div>
            
            <div className="p-8 space-y-5">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                 <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">@</div>
                 <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Email</p>
                    <p className="text-sm font-semibold text-gray-800">{selectedLead.email}</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Phone</p>
                    <p className="font-semibold text-gray-800">{selectedLead.phone || 'N/A'}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Company</p>
                    <p className="font-semibold text-gray-800">{selectedLead.company || 'N/A'}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Message</p>
                <div className="bg-gray-50 p-4 rounded-xl text-gray-600 italic border border-gray-100 text-sm">
                  "{selectedLead.message || 'No message provided.'}"
                </div>
              </div>

              <button onClick={() => setSelectedLead(null)} className="w-full mt-2 py-3.5 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition active:scale-95 shadow-lg">
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadList;