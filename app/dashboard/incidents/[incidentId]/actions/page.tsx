import { AppShell } from "@/components/AppShell";
import { ActionPlan } from "@/components/ActionPlan";
import { playbooks } from "@/lib/playbooks";
import type { IncidentType } from "@/lib/types";

const playbookIds = Object.keys(playbooks) as IncidentType[];

export default function ActionPlanPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return <ResolvedActionPlan searchParams={searchParams} />;
}

async function ResolvedActionPlan({
  searchParams
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const type = playbookIds.includes(params.type as IncidentType)
    ? (params.type as IncidentType)
    : "money_transferred";
  const playbook = playbooks[type];

  return (
    <AppShell>
      <ActionPlan playbook={playbook} />
    </AppShell>
  );
}
