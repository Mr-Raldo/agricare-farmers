import { useAuth } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard, Upload, Bell, MapPin, Users, Settings, LogOut, Leaf,
  ClipboardList, BarChart3, Megaphone, ShieldCheck, Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const farmerItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "New Diagnosis", url: "/dashboard/diagnose", icon: Upload },
  { title: "My Results", url: "/dashboard/results", icon: ClipboardList },
  { title: "Alerts", url: "/dashboard/alerts", icon: Bell },
  { title: "Location", url: "/dashboard/location", icon: MapPin },
];

const agronomistItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Cases", url: "/dashboard/cases", icon: ClipboardList },
  { title: "Alerts", url: "/dashboard/alerts", icon: Bell },
];

const adminItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Users", url: "/dashboard/users", icon: Users },
  { title: "Crops", url: "/dashboard/crops", icon: Sprout },
  { title: "Alerts", url: "/dashboard/alerts", icon: Bell },
  { title: "Broadcast", url: "/dashboard/broadcast", icon: Megaphone },
  { title: "Analytics", url: "/dashboard/analytics", icon: BarChart3 },
  { title: "Activity Log", url: "/dashboard/activity", icon: ShieldCheck },
];

export function AppSidebar() {
  const { user, logout } = useAuth();

  const items = user?.role === "admin" ? adminItems : user?.role === "agronomist" ? agronomistItems : farmerItems;

  return (
    <Sidebar className="border-r-0">
      <div className="p-4 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
          <Leaf className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold text-sidebar-foreground">AgriCare</h1>
          <p className="text-xs text-sidebar-foreground/60">AI Diagnostics</p>
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase text-xs tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center text-sm font-medium text-sidebar-accent-foreground">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
            <p className="text-xs text-sidebar-foreground/50 capitalize">{user?.role}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={logout}
          className="w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
