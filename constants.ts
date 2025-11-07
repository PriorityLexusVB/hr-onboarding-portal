
import { Packet, PacketStatus } from './types';

export const MOCK_PACKETS: Packet[] = [
  {
    id: 'pkt_1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    role: 'Software Engineer',
    startDate: '2024-08-15',
    pay: 120000,
    status: PacketStatus.Completed,
    documents: [
      { id: 'doc_1', name: 'W-4', status: 'signed' },
      { id: 'doc_2', name: 'I-9 Employment Eligibility', status: 'signed' },
      { id: 'doc_3', name: 'Direct Deposit Authorization', status: 'signed' },
      { id: 'doc_4', name: 'Employee Handbook', status: 'signed' },
    ],
  },
  {
    id: 'pkt_2',
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    role: 'Product Manager',
    startDate: '2024-08-20',
    pay: 145000,
    status: PacketStatus.Waiting,
    documents: [
      { id: 'doc_5', name: 'W-4', status: 'pending' },
      { id: 'doc_6', name: 'I-9 Employment Eligibility', status: 'pending' },
      { id: 'doc_7', name: 'Direct Deposit Authorization', status: 'signed' },
      { id: 'doc_8', name: 'Employee Handbook', status: 'pending' },
    ],
  },
  {
    id: 'pkt_3',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    role: 'UX Designer',
    startDate: '2024-09-01',
    pay: 95000,
    status: PacketStatus.NeedsInfo,
    documents: [
      { id: 'doc_9', name: 'W-4', status: 'pending' },
      { id: 'doc_10', name: 'I-9 Employment Eligibility', status: 'pending' },
      { id: 'doc_11', name: 'Direct Deposit Authorization', status: 'pending' },
      { id: 'doc_12', name: 'Employee Handbook', status: 'pending' },
    ],
  },
    {
    id: 'pkt_4',
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    role: 'Marketing Lead',
    startDate: '2024-08-22',
    pay: 110000,
    status: PacketStatus.Waiting,
    documents: [
        { id: 'doc_13', name: 'W-4', status: 'signed' },
        { id: 'doc_14', name: 'I-9 Employment Eligibility', status: 'pending' },
        { id: 'doc_15', name: 'Direct Deposit Authorization', status: 'signed' },
        { id: 'doc_16', name: 'Non-Disclosure Agreement', status: 'pending' },
    ],
  },
];

export const US_STATES = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
    'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
    'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
    'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
    'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
    'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
    'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];
