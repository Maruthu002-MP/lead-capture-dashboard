import { useState } from 'react'
import './index.css'
import LeadForm from './components/LeadForm'
import LeadList from './components/LeadList'

function App() {
  // Key use panni refresh panrathu oru vazhi, ithu work aagum
  const [refreshKey, setRefreshKey] = useState(0);

  const handleLeadAdded = () => {
    console.log("New lead added! Refreshing list...");
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-black tracking-tight">
            LEAD <span className="text-gray-400 font-light">CAPTURE</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Professional Automation Dashboard</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            {/* onLeadAdded function correct-ah pass aagutha nu paarunga */}
            <LeadForm onLeadAdded={handleLeadAdded} />
          </div>

          <div className="lg:col-span-2">
            {/* Key maaruna LeadList thirumbavum mount aagum (useEffect trigger aagum) */}
            <LeadList key={refreshKey} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App