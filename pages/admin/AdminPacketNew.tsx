
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const AdminPacketNew: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    // For now, just navigate back to the list.
    alert('New packet created (mock).');
    navigate('/admin/packets');
  };
  
  return (
    <div className="bg-white shadow-lg rounded-lg max-w-2xl mx-auto">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-gray-800">Create New Packet</h2>
        <p className="text-sm text-gray-500 mt-1">Enter the new hire's details to start the onboarding process.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="p-6 space-y-6">
          <Input id="name" label="Full Name" type="text" placeholder="Jane Doe" required />
          <Input id="email" label="Email Address" type="email" placeholder="jane.doe@example.com" required />
          <Input id="role" label="Role" type="text" placeholder="Software Engineer" required />
          <Input id="startDate" label="Start Date" type="date" required />
          <div>
            <label htmlFor="pay" className="block text-sm font-medium text-gray-700">
              Annual Pay
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                name="pay"
                id="pay"
                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                placeholder="0.00"
                required
              />
               <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm" id="price-currency">
                  USD
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3 rounded-b-lg">
          <Button variant="secondary" onClick={() => navigate('/admin/packets')}>Cancel</Button>
          <Button type="submit">Create & Continue</Button>
        </div>
      </form>
    </div>
  );
};

export default AdminPacketNew;
