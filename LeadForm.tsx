import React from 'react';
import { useForm } from 'react-hook-form';

const LeadForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data: any) => {
    await fetch('/api/crm/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input {...register('name')} placeholder="Name" className="input" />
      <input {...register('email')} placeholder="Email" className="input" />
      <input {...register('phone')} placeholder="Phone" className="input" />
      <textarea {...register('notes')} placeholder="Notes" className="input" />
      <button type="submit" className="btn">Add Lead</button>
    </form>
  );
};

export default LeadForm;