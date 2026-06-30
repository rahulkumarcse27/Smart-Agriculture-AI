"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { translations } from "@/lib/translations";
import {
  Sprout,
  LayoutDashboard,
  ScanLine,
  Leaf,
  FlaskConical,
  TrendingUp,
  FileText,
  User,
  Settings,
  LifeBuoy,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
const toolsNav = [
  {
    key: "fieldMapping",
    title: "Field Mapping",
    url: "/field-mapping",
    icon: Sprout,
  },
  {
    key: "weather",
    title: "Weather",
    url: "/weather",
    icon: Leaf,
  },
  {
    key: "marketPrices",
    title: "Market Prices",
    url: "/market-prices",
    icon: TrendingUp,
  },
  {
    key: "irrigationPlanner",
    title: "Irrigation Planner",
    url: "/irrigation",
    icon: FlaskConical,
  },
];

const mainNav = [
  {
    key: "dashboard",
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    key: "diseaseDetection",
    title: "Disease Detection",
    url: "/disease-detection",
    icon: ScanLine,
  },
  {
    key: "cropRecommendation",
    title: "Crop Recommendation",
    url: "/crop-recommendation",
    icon: Leaf,
  },
  {
    key: "fertilizerGuide",
    title: "Fertilizer Guide",
    url: "/fertilizer-recommendation",
    icon: FlaskConical,
  },
  {
    key: "yieldPrediction",
    title: "Yield Prediction",
    url: "/yield-prediction",
    icon: TrendingUp,
  },
];

const secondaryNav = [
  {
    key: "reports",
    title: "Reports",
    url: "/reports",
    icon: FileText,
  },
  {
    key: "profile",
    title: "Profile",
    url: "/profile",
    icon: User,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [language, setLanguage] = useState("English");
  const t = translations[language as keyof typeof translations];

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);

      setLanguage(parsedUser.language || "English");
    }
  }, []);

  return (
    <Sidebar
      collapsible="icon"
      className="w-50 border-r border-slate-500 bg-[#020817]"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={
                <Link href="/">
                  <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-green-500 text-black">
                    <Sprout className="size-5" />
                  </div>
                  <div className="flex flex-col gap-0.5 leading-none">
                    <span className="font-semibold">AgriSense</span>
                    <span className="text-xs text-sidebar-foreground/60">
                      Smart Agriculture
                    </span>
                  </div>
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-green-500 font-semibold uppercase tracking-wider">
            {language === "Hindi"
              ? "मुख्य"
              : language === "Punjabi"
                ? "ਮੁੱਖ"
                : "Main"}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={pathname === item.url}
                    tooltip={item.title}
                    render={
                      <Link href={item.url}>
                        <item.icon />
                        <span>{t[item.key as keyof typeof t]}</span>
                      </Link>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="text-green-500 font-semibold uppercase tracking-wider">
            {language === "Hindi"
              ? "उपकरण"
              : language === "Punjabi"
                ? "ਟੂਲ"
                : "Tools"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={pathname === item.url}
                    tooltip={item.title}
                    render={
                      <Link href={item.url}>
                        <item.icon />
                        <span>{t[item.key as keyof typeof t]}</span>
                      </Link>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-green-500 font-semibold uppercase tracking-wider">
            {language === "Hindi"
              ? "सेटिंग्स"
              : language === "Punjabi"
                ? "ਸੈਟਿੰਗਾਂ"
                : "Settings"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {user?.role === "admin" && (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin"}
                    tooltip="Admin Dashboard"
                    render={
                      <Link href="/admin">
                        <ShieldCheck />
                        <span>
                          {language === "Hindi"
                            ? "एडमिन डैशबोर्ड"
                            : language === "Punjabi"
                              ? "ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ"
                              : "Admin Dashboard"}
                        </span>
                      </Link>
                    }
                  />
                </SidebarMenuItem>
              )}
              {secondaryNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={pathname === item.url}
                    tooltip={item.title}
                    render={
                      <Link href={item.url}>
                        <item.icon />
                        <span>{t[item.key as keyof typeof t]}</span>
                      </Link>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className="m-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <h4 className="font-semibold text-white">
          {language === "Hindi"
            ? "एआई सहायक"
            : language === "Punjabi"
              ? "ਏਆਈ ਸਹਾਇਕ"
              : "AI Assistant"}
        </h4>

        <p className="mt-2 text-xs text-slate-400">
          {language === "Hindi"
            ? "🌱 फसल, रोग और खेती के बारे में पूछें।"
            : language === "Punjabi"
              ? "🌱 ਫਸਲਾਂ, ਬਿਮਾਰੀਆਂ ਅਤੇ ਖੇਤੀ ਬਾਰੇ ਪੁੱਛੋ।"
              : "🌱 Ask about crops, diseases, and farming."}
        </p>

        <Link
          href="/ai-chat"
          className="mt-4 block w-full rounded-xl bg-green-600 py-2 text-center text-sm font-medium text-white hover:bg-green-700"
        >
          {language === "Hindi"
            ? "एग्री एआई से पूछें"
            : language === "Punjabi"
              ? "ਐਗਰੀ ਏਆਈ ਨੂੰ ਪੁੱਛੋ"
              : "Ask Agri AI"}
        </Link>
      </div>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={pathname === "/support"}
              tooltip="Support"
              render={
                <Link href="/support">
                  <LifeBuoy />
                  <span>
                    {language === "Hindi"
                      ? "सहायता"
                      : language === "Punjabi"
                        ? "ਸਹਾਇਤਾ"
                        : "Support"}
                  </span>
                </Link>
              }
            />
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={pathname === "/settings"}
              tooltip="Settings"
              render={
                <Link href="/settings">
                  <Settings />
                  <span>
                    {language === "Hindi"
                      ? "सेटिंग्स"
                      : language === "Punjabi"
                        ? "ਸੈਟਿੰਗਾਂ"
                        : "Settings"}
                  </span>
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
