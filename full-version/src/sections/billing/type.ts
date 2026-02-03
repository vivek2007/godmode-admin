// @third-party
import { ColumnFiltersState } from '@tanstack/react-table';

// @types
import { DynamicIconProps } from '@/types/tabler';

export enum Plans {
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

export interface PlanFeatures {
  id: string | number;
  label: string;
}

export interface Plan {
  id: string | number;
  name: Plans;
  title: string;
  monthlyPrice: number;
  yearlyPrice: number;
  icon: DynamicIconProps['name'] | string;
  features: PlanFeatures[];
}

export interface Profile {
  address: string;
  contact: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  username?: string;
  address: string;
  contact: string;
  isBlocked: boolean;
}

export interface Account {
  id: string | number;
  profile: Profile;
  plan: Plan;
  taxNo: string;
}

export interface Billing {
  id: string | number;
  createdDate: string;
  account: Account;
  customer: Customer;
  billingStatus: BillingStatus;
  billingCycle: BillingCycle;
}

export type BillingFilterState = {
  columnFilters?: ColumnFiltersState | [];
  globalFilter?: string;
};
