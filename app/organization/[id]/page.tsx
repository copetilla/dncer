import { notFound } from "next/navigation";
import { getOrganization } from "@/lib/organizations/getOrganization";
import OrganizationPage from "@/components/organization/OrganizationPage";

export default async function Organization({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const organization = await getOrganization(id);
  if (!organization) notFound();
  return <OrganizationPage organization={organization} />;
}
