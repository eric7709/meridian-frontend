import DepartmentDetailsScreen from '@/screens/Admin/DepartmentDetailsScreen/ui/DepartmentDetailsScreen';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DepartmentDetailsScreen departmentId={Number(id)} />;
}
