export interface Feature {
  id: string;
  name: string;
}

export type BillingPeriodValue = 'monthly' | 'quarterly' | 'yearly';

export interface BillingPeriods {
  title: string;
  value: BillingPeriodValue;
}

export type PricingOption = {
  period: BillingPeriodValue;
  price?: number;
};

export type FeatureInput = {
  id: string;
  value?: string;
  link?: string;
};

export interface Users {
  id: string;
  name: string;
  photo: string;
}

export interface Plan {
  name: string;
  description: string;
  isRecommended: boolean;
  priceModal: string;
  pricingOptions: PricingOption[];
  yearlyDiscount: number;
  trialPeriodDays: number;
  features: FeatureInput[];
}

export interface PricingPlan extends Plan {
  id: string;
  isDraft: boolean;
  users: Users[];
}

export interface TableTopbarProps {
  onGlobalSearch: (data: string | number) => void;
}
