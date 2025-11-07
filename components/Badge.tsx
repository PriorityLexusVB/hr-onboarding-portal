
import React from 'react';
import { PacketStatus } from '../types';

interface BadgeProps {
  status: PacketStatus;
}

const statusColors: Record<PacketStatus, string> = {
  [PacketStatus.NeedsInfo]: 'bg-yellow-100 text-yellow-800',
  [PacketStatus.Waiting]: 'bg-blue-100 text-blue-800',
  [PacketStatus.Completed]: 'bg-green-100 text-green-800',
};

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]}`}
    >
      {status}
    </span>
  );
};
