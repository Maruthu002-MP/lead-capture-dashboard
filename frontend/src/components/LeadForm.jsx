import { useState } from 'react';
import axios from 'axios';

const LeadForm = ({ onLeadAdded }) => {
  // 1. Ellaa fields-aiyum state-la add pannuvom
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    company: '', 
    message: '', 
    source: 'Website' 
  });
  
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Backend-ku data anupuroam
      await axios.post('http://localhost:5000/api/leads', formData);
      alert("Lead Captured Successfully!");
      
      // Form-a clean panrom
      setFormData({ name: '', email: '', phone: '', company: '', message: '', source: 'Website' });
      onLeadAdded(); 
    } catch (err) {
      alert("Submission failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Capture New Lead</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Name Input */}
        <input type="text" placeholder="Full Name *" required className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-black" 
          onChange={(e) => setFormData({...formData, name: e.target.value})} value={formData.name} />
        
        {/* Email Input */}
        <input type="email" placeholder="Email Address *" required className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
          onChange={(e) => setFormData({...formData, email: e.target.value})} value={formData.email} />

        {/* --- Ippo missing aana fields-a add panrom --- */}

        {/* Phone Input */}
        <input type="text" placeholder="Phone Number" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
          onChange={(e) => setFormData({...formData, phone: e.target.value})} value={formData.phone} />

        {/* Company Input */}
        <input type="text" placeholder="Company Name" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
          onChange={(e) => setFormData({...formData, company: e.target.value})} value={formData.company} />

        {/* Message Input (Textarea) */}
        <textarea placeholder="Your Message" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-black h-24"
          onChange={(e) => setFormData({...formData, message: e.target.value})} value={formData.message}></textarea>

        {/* Source Dropdown */}
        <select className="w-full p-3 border rounded-xl bg-white outline-none focus:ring-2 focus:ring-black" 
          onChange={(e) => setFormData({...formData, source: e.target.value})} value={formData.source}>
          <option value="Website">Website</option>
          <option value="Instagram">Instagram</option>
          <option value="Referral">Referral</option>
          <option value="Other">Other</option>
        </select>

        <button type="submit" disabled={loading} className="w-full bg-black text-white p-4 rounded-xl font-bold hover:bg-gray-800 transition active:scale-95">
          {loading ? "Processing..." : "Submit Lead"}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;