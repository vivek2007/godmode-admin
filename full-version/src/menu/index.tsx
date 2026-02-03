// @project
import pages from './pages';
import manage from './manage';
import other from './other';
import plugins from './plugins';
import uiElements from './ui-elements';

// @types
import { NavItemType } from '@/types/menu';

/***************************  MENU ITEMS  ***************************/

const menuItems: { items: NavItemType[] } = {
  items: [manage, uiElements, plugins, pages, other]
};

export default menuItems;
