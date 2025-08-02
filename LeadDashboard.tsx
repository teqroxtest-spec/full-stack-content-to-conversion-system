import React from 'react';
import LeadForm from './LeadForm';
import LeadList from './LeadList';

const LeadDashboard = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Lead Management Dashboard</h2>
      <LeadForm />
      <LeadList />
    </div>
  );
};

export default LeadDashboard;