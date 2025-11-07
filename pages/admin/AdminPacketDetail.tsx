
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PACKETS } from '../../constants';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

const AdminPacketDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const packet = MOCK_PACKETS.find((p) => p.id === id);

  if (!packet) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Packet not found</h2>
        <Link to="/admin/packets" className="text-indigo-600 hover:underline mt-4 inline-block">
          &larr; Back to all packets
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg max-w-4xl mx-auto">
        <div className="p-6 border-b">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{packet.name}</h2>
                    <p className="text-sm text-gray-500 mt-1">{packet.role} &middot; {packet.email}</p>
                </div>
                <Badge status={packet.status} />
            </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
                <h3 className="font-medium text-gray-600">Start Date</h3>
                <p className="text-gray-800">{new Date(packet.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <div>
                <h3 className="font-medium text-gray-600">Annual Pay</h3>
                <p className="text-gray-800">${packet.pay.toLocaleString()}</p>
            </div>
            <div className="md:col-span-3">
                <h3 className="font-medium text-gray-600 mb-2">Documents</h3>
                <div className="flex flex-wrap gap-2">
                    {packet.documents.map(doc => (
                        <span key={doc.id} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                           {doc.status === 'signed' && (
                                <svg className="w-4 h-4 mr-1.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                           )}
                           {doc.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 flex justify-between items-center rounded-b-lg">
            <Link to="/admin/packets" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                &larr; Back to list
            </Link>
            <div className="flex space-x-3">
                <Button disabled>Download Bundle</Button>
                <Button onClick={() => alert(`Invite sent to ${packet.name}!`)}>Send Invite</Button>
            </div>
        </div>
    </div>
  );
};

export default AdminPacketDetail;
