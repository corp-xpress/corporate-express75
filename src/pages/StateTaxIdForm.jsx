import React, { useMemo, useState } from 'react';
import rules from '../../rules.json';

export default function StateTaxIdForm(){
  // Build a dropdown of states where tax_id.required === true in rules.json
  const states = useMemo(() => {
    try {
      const entries = rules?.states ? Object.entries(rules.states) : [];
      return entries
        .filter(([name, cfg]) => cfg?.tax_id?.required === true)
        .map(([name]) => name)
        .sort();
    } catch {
      return [];
    }
  }, []);

  const [form, setForm] = useState({
    state: '',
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
    alert('State Tax ID request submitted.');
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">State Tax ID</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <label className="text-sm">State (only states that require a state tax ID are listed)</label>
        <select name="state" value={form.state} onChange={handleChange} className="border p-2 rounded">
          <option value="">Select a State</option>
          {states.map(st => <option key={st} value={st}>{st}</option>)}
        </select>
        <input name="businessName" value={form.businessName} onChange={handleChange} placeholder="Business Name" className="border p-2 rounded"/>
        <input name="contactName" value={form.contactName} onChange={handleChange} placeholder="Best Contact Name" className="border p-2 rounded"/>
        <input name="contactEmail" value={form.contactEmail} onChange={handleChange} placeholder="Best Contact Email" className="border p-2 rounded"/>
        <input name="contactPhone" value={form.contactPhone} onChange={handleChange} placeholder="Best Contact Phone" className="border p-2 rounded"/>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Submit</button>
      </form>
    </div>
  );
}
