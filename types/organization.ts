export type OrganizationSession = {
  id: string; title: string; startsAt: string; endsAt: string;
  location: string; capacity: number | null; price: number; currency: string;
};
export type OrganizationPlan = {
  id: string; name: string; description: string | null; credits: number | null;
  access: string; days: number; price: number; currency: string;
};
export type OrganizationAccount = {
  memberships: { id: string; name: string; status: string; credits: number | null; expiresAt: string }[];
  attended: { id: string; title: string; startsAt: string }[];
  error?: string;
};
export type OrganizationData = {
  id: string; name: string; description: string | null; type: string; country: string;
  logo: string | null; isDemo: boolean; sessions: OrganizationSession[];
  plans: OrganizationPlan[]; account: OrganizationAccount | null; timeZone: string;
};
