// @project
import pages from './pages';
import other from './other';

// @types
import { NavItemType } from '@/types/menu';

/***************************  MENU ITEMS  ***************************/

const menuItems: { items: NavItemType[] } = {
  items: [pages, other]
};

export default menuItems;
