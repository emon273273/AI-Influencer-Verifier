"use client";

import { useState, type ReactNode } from "react";
import { Menu, Plus, X } from "lucide-react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  IconButton,
  Input,
  Textarea,
  Typography,
} from "@/components/ui";

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-5">
          {title}
        </Typography>
        {children}
      </CardBody>
    </Card>
  );
}

export default function UiPreviewPage() {
  const [brandName, setBrandName] = useState("GlowSkin BD");
  const [audience, setAudience] = useState("");

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10 text-gray-900 sm:px-6">
      <div>
        <Typography variant="h2" color="blue-gray">
          Common UI Preview
        </Typography>
        <Typography color="gray" className="mt-2 max-w-2xl font-normal">
          Every component below is imported from{" "}
          <code className="rounded bg-blue-gray-50 px-1.5 py-0.5 text-sm">
            @/components/ui
          </code>{" "}
          and wraps Material Tailwind with our project defaults. Feature
          pages should use these — never import{" "}
          <code className="rounded bg-blue-gray-50 px-1.5 py-0.5 text-sm">
            @material-tailwind/react
          </code>{" "}
          directly.
        </Typography>
      </div>

      <Section title="Typography">
        <div className="space-y-2">
          <Typography variant="h1" color="blue-gray">
            Heading 1 — Influencer Audit Report
          </Typography>
          <Typography variant="h3" color="blue-gray">
            Heading 3 — Score Breakdown
          </Typography>
          <Typography variant="h5" color="blue-gray">
            Heading 5 — Brand Safety
          </Typography>
          <Typography color="gray">
            Paragraph — authentic buyer intent with verbatim evidence from
            public comments.
          </Typography>
          <Typography variant="small" color="gray">
            Small — helper and caption text.
          </Typography>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Run Audit</Button>
          <Button variant="outlined">Save Brand</Button>
          <Button variant="text">Cancel</Button>
          <Button variant="gradient" color="blue">
            Export PDF
          </Button>
          <Button disabled>Disabled</Button>
          <Button loading>Running Audit</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium (default)</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section title="Icon Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <IconButton aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </IconButton>
          <IconButton variant="filled" aria-label="Add creator">
            <Plus className="h-5 w-5" />
          </IconButton>
          <IconButton variant="outlined" aria-label="Close dialog">
            <X className="h-5 w-5" />
          </IconButton>
          <IconButton disabled aria-label="Disabled action">
            <Plus className="h-5 w-5" />
          </IconButton>
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Brand Name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            helperText="This name appears on every report."
          />
          <Input
            label="Creator Handle"
            value=""
            onChange={() => undefined}
            error="Creator handle is required."
          />
          <Input label="Disabled Field" value="Cannot edit this" disabled />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            size="lg"
          />
        </div>
      </Section>

      <Section title="Textarea">
        <div className="grid gap-5 sm:grid-cols-2">
          <Textarea
            label="Target Audience"
            rows={3}
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            helperText="Age, location, and interests of the ideal buyer."
          />
          <Textarea
            label="Taboo Topics"
            rows={3}
            defaultValue=""
            error="Please describe at least one restricted topic."
          />
        </div>
      </Section>

      <Section title="Chips (badges & tags)">
        <div className="flex flex-wrap gap-3">
          <Chip value="HIRE" color="green" />
          <Chip value="CAUTION" color="amber" />
          <Chip value="SKIP" color="red" />
          <Chip value="SHORTLISTED" color="blue" />
          <Chip value="Skincare" variant="outlined" />
          <Chip value="Soon" color="green" className="rounded-full" />
        </div>
      </Section>

      <Section title="Card">
        <Card className="max-w-sm border border-blue-gray-100 shadow-sm">
          <CardHeader color="blue-gray" className="p-4">
            <Typography variant="h6" color="white">
              GlowSkin BD
            </Typography>
            <Typography variant="small" color="white" className="opacity-80">
              Skincare · Brand Brief
            </Typography>
          </CardHeader>
          <CardBody>
            <Typography color="gray" className="font-normal">
              Target audience: women 18–35 in Dhaka who buy skincare on
              Facebook. Competitors: Brand X, Brand Y.
            </Typography>
          </CardBody>
          <CardFooter className="flex gap-2 pt-0">
            <Button size="sm" variant="outlined">
              View Brief
            </Button>
            <Button size="sm">Run Audit</Button>
          </CardFooter>
        </Card>
      </Section>
    </main>
  );
}
