// @third-party
import { ColumnFiltersState } from '@tanstack/react-table';

export enum Roles {
  SUPER_ADMIN = 'Super Admin',
  ADMIN = 'Admin',
  ENGINEER = 'Engineer',
  DEVELOPER = 'Developer'
}

export enum Status {
  ACTIVE = 'Active',
  PENDING = 'Pending',
  REPORTED = 'Reported',
  BLOCKED = 'Blocked'
}

export interface RoleDetails {
  title: string;
  name: Roles;
  content: string;
}

export interface Profile {
  avatar: string | File;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  contact: string;
  dialCode: string;
  role: string;
  status: Status;
  createdDate: Date | string;
  zipCode?: string;
  address?: string;
}

export interface User extends Profile {
  id: string;
  activity: string;
  timePeriod: string;
  loginDate: string;
}

export type UserFilterState = {
  columnFilters?: ColumnFiltersState | [];
  globalFilter?: string;
};
