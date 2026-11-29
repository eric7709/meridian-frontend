import DepartmentDetailsScreen from '@/screens/Admin/DepartmentDetailsScreen/ui/DepartmentDetailsScreen';
import { ALL_DEPARTMENTS } from '@/screens/Admin/DepartmentScreen/utils/constants';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const department =
    ALL_DEPARTMENTS.find((d) => d.id === Number(id)) ?? ALL_DEPARTMENTS[0];

  return <DepartmentDetailsScreen department={department} />;
}