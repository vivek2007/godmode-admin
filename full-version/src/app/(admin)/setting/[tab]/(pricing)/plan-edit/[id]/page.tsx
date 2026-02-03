import { Suspense } from 'react';

// @next
import dynamic from 'next/dynamic';

// @project
import Loader from '@/components/Loader';

const PricingPlanEdit = dynamic(() => import('@/views/admin/setting/pricing/plan-edit'));

/*************************** PRICING - PLAN EDIT ***************************/

export default async function EditPricingPlan({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <Suspense fallback={<Loader />}>
      <PricingPlanEdit id={id} />
    </Suspense>
  );
}
