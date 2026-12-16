"use client";

import { Avatar } from "eclipse/components/ui/avatar";
import { Badge } from "eclipse/components/ui/badge";
import { BarChart } from "eclipse/components/ui/bar-chart";
import { Button } from "eclipse/components/ui/button";
import { Callout } from "eclipse/components/ui/callout";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "eclipse/components/ui/card";
import { ChartCard } from "eclipse/components/ui/chart-card";
import { CopyButton } from "eclipse/components/ui/copy-button";
import { EmptyStateCard } from "eclipse/components/ui/empty-state-card";
import { Field, FieldGroup, FieldLabel } from "eclipse/components/ui/field";
import { Input } from "eclipse/components/ui/input";
import { MetricsSummaryCard } from "eclipse/components/ui/metrics-summary-card";
import { PortalClassName } from "eclipse/components/ui/portal";
import { Progress } from "eclipse/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "eclipse/components/ui/radio-group";
import { Select } from "eclipse/components/ui/select";
import { Separator } from "eclipse/components/ui/separator";
import { Slider } from "eclipse/components/ui/slider";
import { Switch } from "eclipse/components/ui/switch";
import { Textarea } from "eclipse/components/ui/textarea";
import { TextareaWithCounter } from "eclipse/components/ui/textarea-with-counter";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "eclipse/components/ui/toggle-group";
import {
  Activity,
  ArrowRight,
  ChevronDown,
  CreditCard,
  Database,
  DatabaseBackup,
  Gauge,
  KeyRound,
  LayoutGrid,
  Search,
  Settings,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

import { useDocsTheme } from "@/components/theme-picker";

const compact = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  notation: "compact",
});
const usd = new Intl.NumberFormat("en-US", {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
});

const queries = Array.from({ length: 30 }, (_, day) =>
  Math.round(1200 + 400 * Math.sin(day / 3) + 150 * Math.cos(day / 1.7))
);

const regions = [
  { label: "US East (N. Virginia)", value: "us-east-1" },
  { label: "EU Central (Frankfurt)", value: "eu-central-1" },
  { label: "AP Southeast (Singapore)", value: "ap-southeast-1" },
];

const CONNECTION_STRING =
  "prisma+postgres://accelerate.prisma-data.net/?api_key=…";

const PrimitivesCard = () => (
  <Card className="gap-5">
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        Button <ArrowRight aria-hidden />
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
    </div>
    <div className="relative">
      <Input aria-label="Name" className="pr-9" placeholder="Name" />
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
    <Textarea aria-label="Message" placeholder="Message" />
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        <Badge>Badge</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge dot variant="success">
          Live
        </Badge>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroup aria-label="Size" className="flex gap-2" defaultValue="a">
          <RadioGroupItem aria-label="Small" value="a" />
          <RadioGroupItem aria-label="Large" value="b" />
        </RadioGroup>
        <Switch aria-label="Enabled" defaultChecked />
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <ToggleGroup defaultValue={["day"]}>
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <Button.Group>
        <Button variant="outline">Deploy</Button>
        <Button aria-label="More deploy options" variant="outline">
          <ChevronDown aria-hidden />
        </Button>
      </Button.Group>
    </div>
  </Card>
);

const QueriesCard = () => (
  <ChartCard
    name="Queries"
    percentageChange={8.2}
    percentageChangeTooltip="Compared with the previous 30 days"
    tooltip="Queries served per day"
    value="36.4k"
    valueHelper="of 50k"
  >
    <BarChart data={queries} labels={["Jun 1", "Jun 15", "Jun 30"]} />
  </ChartCard>
);

const PlanCard = () => (
  <Card className="gap-4">
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-md bg-muted/50 p-3">
        <p className="text-muted-foreground text-xs uppercase tracking-wide">
          Plan
        </p>
        <p className="font-semibold">Pro</p>
        <p className="text-muted-foreground text-sm">Monthly</p>
      </div>
      <div className="rounded-md bg-muted/50 p-3">
        <p className="text-muted-foreground text-xs uppercase tracking-wide">
          Next invoice
        </p>
        <p className="font-semibold">Dec 1</p>
        <p className="text-muted-foreground text-sm">$49.00</p>
      </div>
    </div>
    <Button className="w-full">View billing</Button>
  </Card>
);

const CreateDatabaseCard = () => (
  <Card className="gap-5">
    <CardHeader>
      <CardTitle>Create a database</CardTitle>
      <CardDescription>
        Provision Prisma Postgres in the region closest to your users.
      </CardDescription>
    </CardHeader>
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="showcase-db-name">Database name</FieldLabel>
        <Input id="showcase-db-name" placeholder="e.g. production" />
      </Field>
      <Select
        className="w-full"
        data={regions}
        defaultValue="eu-central-1"
        label="Region"
      />
    </FieldGroup>
    <div className="flex flex-col gap-2">
      <Button className="w-full">Create database</Button>
      <Button className="w-full" variant="outline">
        Cancel
      </Button>
    </div>
  </Card>
);

const ConnectionCard = () => (
  <Card className="gap-4">
    <CardHeader>
      <CardTitle>Connect your app</CardTitle>
      <CardDescription>
        Add the connection string to your <code>.env</code> file.
      </CardDescription>
    </CardHeader>
    <div className="flex items-center gap-2 rounded-md bg-muted/50 py-1.5 pr-1.5 pl-3">
      <code className="min-w-0 flex-1 truncate font-mono text-xs">
        {CONNECTION_STRING}
      </code>
      <CopyButton value={CONNECTION_STRING} />
    </div>
    <Callout variant="info">Keep the API key out of version control.</Callout>
  </Card>
);

interface NavItem {
  icon: LucideIcon;
  label: string;
}

const NavList = ({
  title,
  items,
  active,
}: {
  title: string;
  items: NavItem[];
  active: string;
}) => (
  <Card className="gap-2 px-3 py-4">
    <p className="px-2 text-muted-foreground text-xs">{title}</p>
    <nav className="flex flex-col">
      {items.map(({ icon: Icon, label }) => (
        <button
          className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-muted data-[active=true]:bg-muted data-[active=true]:font-medium"
          data-active={label === active}
          key={label}
          type="button"
        >
          <Icon aria-hidden className="size-4 text-muted-foreground" />
          {label}
        </button>
      ))}
    </nav>
  </Card>
);

const NavCards = () => (
  <div className="grid grid-cols-2 gap-4">
    <NavList
      active="Databases"
      items={[
        { icon: Database, label: "Databases" },
        { icon: Activity, label: "Query insights" },
        { icon: DatabaseBackup, label: "Backups" },
        { icon: Gauge, label: "Usage" },
      ]}
      title="Project"
    />
    <NavList
      active="Billing"
      items={[
        { icon: Users, label: "Members" },
        { icon: CreditCard, label: "Billing" },
        { icon: KeyRound, label: "API keys" },
        { icon: Settings, label: "Settings" },
      ]}
      title="Workspace"
    />
  </div>
);

const OperationsCard = () => (
  <MetricsSummaryCard
    data={{
      limit: { included: 500_000 },
      percentageChange: {
        comparisonDescription: "Compared with the previous 30 days",
        value: 6.8,
      },
      topGroupings: [
        {
          label: { color: "var(--chart-1)", displayName: "api", id: "api" },
          percentage: 52,
          value: 214_300,
        },
        {
          label: { color: "var(--chart-2)", displayName: "web", id: "web" },
          percentage: 31,
          value: 127_900,
        },
        {
          label: {
            color: "var(--chart-3)",
            displayName: "worker",
            id: "worker",
          },
          percentage: 17,
          value: 70_100,
        },
      ],
      total: 412_300,
    }}
    formatValue={(value) => compact.format(value)}
    title="Operations by database"
  />
);

const SPEND_MIN = 50;
const SPEND_MAX = 10_000;
const CURRENT_SPEND = 1240;

const SpendLimitCard = () => {
  const [limit, setLimit] = useState(2500);
  const [notes, setNotes] = useState("");

  return (
    <Card className="gap-5">
      <CardHeader>
        <CardTitle>Spend limit</CardTitle>
        <CardDescription>
          Pause the workspace once usage reaches this amount.
        </CardDescription>
      </CardHeader>
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <span className="font-medium text-sm">Monthly limit</span>
          <span className="font-semibold text-2xl tabular-nums">
            {usd.format(limit)}
          </span>
        </div>
        <Slider
          aria-label="Monthly limit"
          max={SPEND_MAX}
          min={SPEND_MIN}
          onValueChange={(value) => setLimit(value as number)}
          step={50}
          value={limit}
        />
        <div className="flex justify-between text-muted-foreground text-xs">
          <span>{usd.format(SPEND_MIN)} (min)</span>
          <span>{usd.format(SPEND_MAX)} (max)</span>
        </div>
      </div>
      <Separator />
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Spent this month</span>
          <span className="tabular-nums">
            {usd.format(CURRENT_SPEND)} of {usd.format(limit)}
          </span>
        </div>
        <Progress
          aria-label="Spent this month"
          value={Math.min(100, (CURRENT_SPEND / limit) * 100)}
        />
      </div>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="showcase-alerts">Email me at 80%</FieldLabel>
        <Switch defaultChecked id="showcase-alerts" />
      </Field>
      <TextareaWithCounter
        aria-label="Notes"
        maxLength={140}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Add a note for your team…"
        value={notes}
      />
    </Card>
  );
};

const members = [
  {
    email: "ada@prisma.io",
    initials: "AL",
    name: "Ada Lovelace",
    role: "Owner",
  },
  {
    email: "alan@prisma.io",
    initials: "AT",
    name: "Alan Turing",
    role: "Admin",
  },
  {
    email: "grace@prisma.io",
    initials: "GH",
    name: "Grace Hopper",
    role: "Developer",
  },
];

const MembersCard = () => (
  <Card className="gap-4">
    <CardHeader className="flex-row items-center justify-between">
      <CardTitle>Members</CardTitle>
      <CardAction>
        <Button size="sm" variant="outline">
          Invite
        </Button>
      </CardAction>
    </CardHeader>
    <ul className="flex flex-col gap-3">
      {members.map((member) => (
        <li className="flex items-center gap-3" key={member.email}>
          <Avatar initials={member.initials} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-sm">{member.name}</p>
            <p className="truncate text-muted-foreground text-xs">
              {member.email}
            </p>
          </div>
          <Badge variant={member.role === "Owner" ? "default" : "secondary"}>
            {member.role}
          </Badge>
        </li>
      ))}
    </ul>
  </Card>
);

const BackupsCard = () => (
  <EmptyStateCard
    actionButton={
      <Button className="mt-2" size="sm">
        Create backup
      </Button>
    }
    className="w-full"
    description="Snapshots of this database appear here."
    icon={<DatabaseBackup aria-hidden className="size-5" />}
    title="No backups yet"
  />
);

const TemplatesCard = () => (
  <Card className="gap-4">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <LayoutGrid aria-hidden className="size-4" />
        Start from a template
      </CardTitle>
      <CardDescription>Next.js, Hono, Nuxt and more.</CardDescription>
    </CardHeader>
    <CardFooter className="gap-2">
      <Button size="sm">Browse templates</Button>
      <Button size="sm" variant="ghost">
        Skip
      </Button>
    </CardFooter>
  </Card>
);

const columnClass =
  "min-w-0 gap-4 xl:columns-2 [&>*]:mb-4 [&>*]:break-inside-avoid";

// Keep each card in one theme, even when its height changes.
export const HomeShowcase = () => {
  const { theme } = useDocsTheme();
  const scope = theme === "system" ? "dark text-foreground" : undefined;
  return (
    <div className="grid gap-x-4 md:grid-cols-2">
      <div className={columnClass}>
        <PrimitivesCard />
        <NavCards />
        <MembersCard />
        <QueriesCard />
        <PlanCard />
        <OperationsCard />
      </div>
      <div className={`${columnClass} ${scope ?? ""}`}>
        <PortalClassName value={scope}>
          <CreateDatabaseCard />
          <SpendLimitCard />
          <ConnectionCard />
          <BackupsCard />
          <TemplatesCard />
        </PortalClassName>
      </div>
    </div>
  );
};
