// @next
import dynamic from 'next/dynamic';

// @project
const Setting = dynamic(() => import('@/views/admin/setting'));

/***************************  SETTING  ***************************/

type Props = {
  params: Promise<{ tab: string }>;
};

export default async function Settings({ params }: Props) {
  const { tab } = await params;
  return <Setting tab={tab} />;
}

export async function generateStaticParams() {
  const response = ['profile', 'general', 'pricing', 'internationalization', 'authentication'];

  return response.map((tab: string) => ({
    tab: tab || 'profile'
  }));
}
