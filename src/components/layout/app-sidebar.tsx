"use client";

import { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
} from "@material-tailwind/react";
import { Chip, IconButton, Typography } from "@/components/ui";
import {
  Briefcase,
  Folder,
  LayoutDashboard,
  Menu,
  Scale,
  Search,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  badge?: string;
};

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Brand Profiles", icon: Briefcase },
  { label: "New Audit", icon: Search, badge: "Soon" },
  { label: "Campaigns", icon: Folder },
  { label: "Comparison", icon: Scale },
  { label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const [open, setOpen] = useState(false);
  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-gray-200 bg-white/90 px-4 py-3 backdrop-blur">
        <IconButton
          variant="text"
          color="blue-gray"
          onClick={openDrawer}
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" />
        </IconButton>
        <div>
          <Typography
            variant="h6"
            color="blue-gray"
            className="leading-tight"
          >
            AI Influencer Auditor
          </Typography>
          <Typography variant="small" color="gray" className="leading-tight">
            Instagram &amp; Facebook vetting
          </Typography>
        </div>
        <Chip
          value="Phase 1 setup"
          size="sm"
          color="blue"
          className="ml-auto hidden sm:block"
        />
      </header>

      <Drawer open={open} onClose={closeDrawer}>
        <div className="mb-2 flex items-center justify-between p-4">
          <Typography variant="h5" color="blue-gray">
            Influencer Auditor
          </Typography>
          <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
            <X className="h-5 w-5" />
          </IconButton>
        </div>
        <List>
          {navItems.map((item) => (
            <ListItem
              key={item.label}
              selected={item.active}
              onClick={closeDrawer}
            >
              <ListItemPrefix>
                <item.icon className="h-5 w-5" />
              </ListItemPrefix>
              {item.label}
              {item.badge ? (
                <ListItemSuffix>
                  <Chip
                    value={item.badge}
                    size="sm"
                    color="green"
                    className="rounded-full"
                  />
                </ListItemSuffix>
              ) : null}
            </ListItem>
          ))}
        </List>
        <div className="px-4 pt-2">
          <Typography variant="small" color="gray" className="font-normal">
            Next up: Brand Briefs, creator audits, purchase-intent scoring,
            and evidence-backed Hire / Caution / Skip reports.
          </Typography>
        </div>
      </Drawer>
    </>
  );
}
