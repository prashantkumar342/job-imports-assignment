import { useSettingsStore } from "@/store/settings.store";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import { SidebarTrigger } from "./ui/sidebar";
import { ButtonGroup } from "./ui/button-group";
import { useRouter } from "next/navigation";

export default function Header({
  chip = false,
  showBack = true,
  chipText,
  title,
  subtitle,
  showOpenSidebar = true,
  rightAction,
}: {
  chip?: boolean;
  showBack?: boolean;
  chipText?: string;
  title?: string;
  subtitle?: string | React.ReactNode | (() => React.ReactNode);
  showOpenSidebar?: boolean;
  rightAction?: () => React.ReactNode;
}) {
  const router = useRouter();
  const { themeMode, setThemeMode } = useSettingsStore();

  const renderSubtitle = () => {
    if (!subtitle) return null;
    if (typeof subtitle === "function") {
      return subtitle();
    }
    if (typeof subtitle === "string") {
      return <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>;
    }
    return subtitle;
  };

  const renderRightAction = () => {
    if (!rightAction) return null;
    return rightAction();
  };

  return (
    <div className="sticky top-0 z-50 border-b bg-card">
      <div className="px-2 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-4">
        <div className="flex-1 flex items-center min-w-0">
          {showBack && (
            <Button variant="ghost" size="icon" className="shrink-0 rounded-xl size-8 sm:size-9" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          )}

          <div className="px-2 sm:px-3 min-w-0 flex-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-1">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground truncate">{title}</h1>
              {chip && (
                <div className="px-2 sm:px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-medium whitespace-nowrap">
                  {chipText}
                </div>
              )}
            </div>
            <div className="line-clamp-2 sm:line-clamp-1">{renderSubtitle()}</div>
          </div>
        </div>

        <div className="flex gap-1.5 sm:gap-2 shrink-0">{renderRightAction()}</div>

        <ButtonGroup className="shrink-0">
          {showOpenSidebar && <SidebarTrigger variant="outline" className="size-8 sm:size-9" />}
          <Button
            onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
            size="icon"
            variant="outline"
            className="size-8 sm:size-9"
          >
            {themeMode === "dark" ? <Sun className="h-4 w-4 sm:h-5 sm:w-5" /> : <Moon className="h-4 w-4 sm:h-5 sm:w-5" />}
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}
