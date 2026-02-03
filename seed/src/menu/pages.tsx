// @types
import { NavItemType } from '@/types/menu';

/***************************  MENU ITEMS - PAGES  ***************************/

const pages: NavItemType = {
  id: 'group-page',
  title: 'page',
  icon: 'IconDotsVertical',
  type: 'group',
  children: [
    {
      id: 'sample-page',
      title: 'sample-page',
      type: 'item',
      url: '/sample-page',
      icon: 'IconBrandChrome'
    }
  ]
};

export default pages;
