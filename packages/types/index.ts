export enum UserRole {
  CITOYEN = 'CITOYEN',
  AGENT_HYSACAM = 'AGENT_HYSACAM',
  AUTORITE_MUNICIPALE = 'AUTORITE_MUNICIPALE',
}

export enum ReportStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
}

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  neighborhood?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  type: string;
  description?: string;
  latitude: number;
  longitude: number;
  status: ReportStatus;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Truck {
  id: string;
  licensePlate: string;
  currentLatitude: number;
  currentLongitude: number;
  status: 'ACTIVE' | 'INACTIVE';
  lastUpdate: Date;
}
