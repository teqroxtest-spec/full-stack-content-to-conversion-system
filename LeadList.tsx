import React, { useEffect, useState } from 'react';

const LeadList = () => {
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/crm/leads')
      .then(res => res.json())
      .then(setLeads);
  }, []);

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Leads</h3>
      <ul>
        {leads.map((lead, idx) => (
          <li key={idx} className="border p-2 mb-2">
            <strong>{lead.name}</strong> - {lead.email} ({lead.phone})
            <span className={
              lead.leadScore >= 80 ? 'text-green-600' : lead.leadScore >= 60 ? 'text-yellow-600' : 'text-gray-600'
            }> ● Score: {lead.leadScore} </span>
            <p>{lead.notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeadList;