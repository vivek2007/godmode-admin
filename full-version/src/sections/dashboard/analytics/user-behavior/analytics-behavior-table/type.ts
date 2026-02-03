// @third-party
import { Table } from '@tanstack/react-table';

export interface Users {
  id: string;
  name: string;
  photo: string;
}

export interface Person {
  id: string;
  user: {
    src?: string;
    name: string;
  };
  amount: string;
  status: string;
  dateTime: {
    date: string;
    time: string;
  };
  progress: number;
}

export interface TableTopbarProps {
  table: Table<Person>;
  onGlobalSearch: (data: string | number) => void;
}
