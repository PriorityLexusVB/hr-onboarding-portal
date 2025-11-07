
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_PACKETS } from '../../constants';
import { Packet, PacketStatus } from '../../types';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

const PacketListItem: React.FC<{ packet: Packet }> = ({ packet }) => {
  const navigate = useNavigate();

  return (
    <li 
        onClick={() => navigate(`/admin/packets/${packet.id}`)} 
        className="bg-white px-4 py-4 sm:px-6 shadow rounded-lg hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className="truncate">
          <p className="text-sm font-medium text-indigo-600 truncate">{packet.name}</p>
          <p className="text-sm text-gray-500 truncate">{packet.role}</p>
        </div>
        <div className="ml-2 flex-shrink-0 flex flex-col items-end space-y-2">
          <Badge status={packet.status} />
          <p className="text-sm text-gray-500">
            Starts: {new Date(packet.startDate).toLocaleDateString()}
          </p>
        </div>
      </div>
    </li>
  );
};

const AdminPacketList: React.FC = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Onboarding Packets</h2>
        <Link to="/admin/packets/new">
          <Button>New Packet</Button>
        </Link>
      </div>
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200 space-y-4 p-4 bg-gray-50">
          {MOCK_PACKETS.map((packet) => (
            <PacketListItem key={packet.id} packet={packet} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPacketList;
