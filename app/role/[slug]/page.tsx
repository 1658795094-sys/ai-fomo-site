import { notFound } from "next/navigation";
import RolePageClient from "./RolePageClient";
import { RoleKey, roleData, roleOrder } from "../../lib/role-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return roleOrder.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function RoleDetailPage({ params }: Props) {
  const { slug } = await params;
  const role = roleData[slug as RoleKey];

  if (!role) {
    notFound();
  }

  const currentIndex = roleOrder.indexOf(role.key);
  const prevIndex = (currentIndex - 1 + roleOrder.length) % roleOrder.length;
  const nextIndex = (currentIndex + 1) % roleOrder.length;
  const prevRole = roleData[roleOrder[prevIndex]];
  const nextRole = roleData[roleOrder[nextIndex]];

  return (
    <RolePageClient
      role={role}
      prevRoleSlug={prevRole.key}
      prevRoleName={prevRole.name}
      nextRoleSlug={nextRole.key}
      nextRoleName={nextRole.name}
    />
  );
}
