import { useLocation, Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Home, Tag, Wrench, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", key: "bottomNav.home", icon: Home },
  { href: "/offers", key: "bottomNav.offers", icon: Tag },
  { href: "/services", key: "bottomNav.maintenance", icon: Wrench },
  { href: "/profile", key: "bottomNav.profile", icon: User },
];

export default function BottomNav() {
  const [location] = useLocation();
  const { t } = useTranslation();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 bg-black border-t border-white/[0.06] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      data-testid="nav-bottom"
    >
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const isActive =
            tab.href === "/"
              ? location === "/"
              : location.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full"
              data-testid={`nav-tab-${tab.href.replace(/\//g, "") || "home"}`}
            >
              <tab.icon
                className={cn(
                  "transition-colors duration-200",
                  isActive ? "text-[#C6A75E]" : "text-[#888888]"
                )}
                size={24}
              />
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors duration-200 font-arabic",
                  isActive ? "text-[#C6A75E]" : "text-[#888888]"
                )}
              >
                {t(tab.key)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
