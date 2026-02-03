'use client';

import { useEffect } from 'react';

// @next
import { useRouter, usePathname } from 'next/navigation';

// @mui
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

// @project
import { AnalyticsOverview, AnalyticsPerformance, AnalyticsUserBehavior } from '@/sections/dashboard/analytics';
import { handlerBreadcrumbs } from '@/states/breadcrumbs';
import { handlerActiveItem, useGetMenuMaster } from '@/states/menu';

type Props = {
  tab: string;
};

/***************************  DASHBOARD - ANALYTICS  ***************************/

export default function DashboardAnalytics({ tab = 'overview' }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { menuMaster } = useGetMenuMaster();

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    router.replace(`/dashboard/analytics/${newValue}`);
  };

  useEffect(() => {
    if (menuMaster.openedItem !== 'dashboard') handlerActiveItem('dashboard');
    handlerBreadcrumbs(`/dashboard/analytics/${tab}`, [{ title: 'analytics' }, { title: tab }]);
    // eslint-disable-next-line
  }, [pathname]);

  return (
    <Stack sx={{ gap: { xs: 3, md: 4 } }}>
      <Tabs variant="scrollable" scrollButtons="auto" value={tab} onChange={handleChange} aria-label="analytics tabs">
        <Tab label="Overview" value="overview" />
        <Tab label="User Behavior" value="user-behavior" />
        <Tab label="Performance" value="performance" />
      </Tabs>
      <Box>
        {tab === 'overview' && <AnalyticsOverview />}
        {tab === 'user-behavior' && <AnalyticsUserBehavior />}
        {tab === 'performance' && <AnalyticsPerformance />}
      </Box>
    </Stack>
  );
}
