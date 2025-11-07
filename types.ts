
export enum PacketStatus {
  NeedsInfo = 'Needs Info',
  Waiting = 'Waiting',
  Completed = 'Completed',
}

export interface Document {
  id: string;
  name: string;
  status: 'pending' | 'signed';
}

export interface Packet {
  id: string;
  name: string;
  email: string;
  role: string;
  startDate: string;
  pay: number;
  status: PacketStatus;
  documents: Document[];
}
