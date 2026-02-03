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

export enum Plans {
  FREE = 'Free',
  BASIC = 'Basic',
  STARTER = 'Starter',
  ENTERPRISE = 'Enterprise'
}

export enum BillingStatus {
  PAID = 'Paid',
  SCHEDULED = 'Scheduled'
}

export enum BillingCycle {
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export interface RoleDetails {
  title: string;
  name: Roles;
  content: string;
}

export interface Follower {
  id: string;
  name: string;
  photo: string;
}

export interface Profile {
  avatar: string | File;
  firstName: string;
  lastName: string;
  caption?: string;
  personname: string;
  email: string;
  contact: string;
  dialCode: string;
  role: string;
  status: Status;
  createdDate: Date | string;
  skills?: string[];
  zipCode?: string;
  address?: string;
  isPublic: boolean;
}

export interface Plan {
  id: string | number;
  name: Plans;
  title: string;
  monthlyPrice: number;
  yearlyPrice: number;
}

export interface Person extends Profile {
  id: string;
  activity: string;
  timePeriod: string;
  loginDate: string;
  progress: number;
  followers?: Follower[];
  plan: Plan;
  billingStatus: BillingStatus;
  billingCycle: BillingCycle;
}

export type PersonFilterState = {
  columnFilters?: ColumnFiltersState | [];
  globalFilter?: string;
};
