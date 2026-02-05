import { cn } from "@/lib/utils";
import {
    Activity,
    Building2,
    CreditCard,
    LayoutDashboard,
    LogOut,
    MessageSquare,
    Settings,
    Users
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Inquilinos",
      href: "/tenants",
      icon: Building2,
    },
    {
      name: "Usuários",
      href: "/users",
      icon: Users,
    },
    {
      name: "Monitoramento IA",
      href: "/ai-monitoring",
      icon: Activity,
    },
    {
      name: "Canais",
      href: "/channels",
      icon: MessageSquare,
    },
    {
      name: "Financeiro",
      href: "/finance",
      icon: CreditCard,
    },
    {
      name: "Configurações",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <div className={cn("pb-12 min-h-screen bg-card border-r w-64 flex flex-col justify-between", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight text-primary">
            Codeia Admin
          </h2>
          <div className="space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href))
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground"
                )}
              >
                <link.icon className="mr-2 h-4 w-4" />
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="px-3 py-4">
        <button className="flex w-full items-center rounded-md px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10">
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </button>
      </div>
    </div>
  );
}
