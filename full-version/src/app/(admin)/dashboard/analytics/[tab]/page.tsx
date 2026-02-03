// @next
import dynamic from 'next/dynamic';

// @project
const DashboardAnalytics = dynamic(() => import('@/views/admin/dashboard/analytics'));

/***************************  DASHBOARD - ANALYTICS  ***************************/

type Props = {
  params: Promise<{ tab: string }>;
};

export default async function Dashboard({ params }: Props) {
  const { tab } = await params;
  return <DashboardAnalytics tab={tab} />;
}

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const response = ['overview', 'user-behavior', 'performance'];

  return response.map((tab: string) => ({
    tab: tab || 'overview'
  }));
}
