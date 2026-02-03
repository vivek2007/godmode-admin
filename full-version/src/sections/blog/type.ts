// @third-party
import { ColumnFiltersState } from '@tanstack/react-table';

// @types
import { CountryType } from '@/data/countries';
import { FileDetails } from '@/types/file';

export interface Profile {
  id: string | number;
  avatar: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  contact: string;
  dialCode: CountryType['dialCode'];
}

export interface BlogSEO {
  title: string;
  description: string;
}

export interface BlogDetails {
  banner?: FileDetails;
  title?: string;
  caption?: string;
  content?: string;
  tags?: string[];
  categories?: string[];
}

export interface Blog extends BlogDetails {
  id: string;
  refferenceId?: string;
  profile: Profile;
  seo?: BlogSEO;
  slug?: string;
  visits?: number;
  isArchived?: boolean;
  isDraft?: boolean;
  createdDate: string | Date;
}

export type BlogFilterState = {
  columnFilters?: ColumnFiltersState | [];
  globalFilter?: string;
};
