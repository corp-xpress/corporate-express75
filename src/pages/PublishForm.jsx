import React, { useState } from 'react';

export default function PublishForm(){
  const [form, setForm] = useState({
    businessName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  });

  function handleChange(e){
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e){
    e.preventDefault();
    alert('Request received. We will contact you with a quote for LLC Publishing.');
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Publish LLC — Get Quote</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <input name="businessName" value={form.businessName} onChange={handleChange} placeholder="Business Name" className="border p-2 rounded"/>
        <input name="contactName" value={form.contactName} onChange={handleChange} placeholder="Best Contact Name" className="border p-2 rounded"/>
        <input name="contactEmail" value={form.contactEmail} onChange={handleChange} placeholder="Best Contact Email" className="border p-2 rounded"/>
        <input name="contactPhone" value={form.contactPhone} onChange={handleChange} placeholder="Best Contact Phone" className="border p-2 rounded"/>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Submit</button>
      </form>
    </div>
  );
}
