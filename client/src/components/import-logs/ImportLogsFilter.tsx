"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarDays, Filter, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  fromDate: Date | "";
  toDate: Date | "";
  setFromDate: (v: Date | "") => void;
  setToDate: (v: Date | "") => void;
  onApply: () => void;
};

function toInputValue(date: Date | ""): string {
  if (!date) return "";
  return date instanceof Date ? date.toISOString().split("T")[0] : "";
}

function fromInputValue(val: string): Date | "" {
  if (!val) return "";
  const d = new Date(val);
  return isNaN(d.getTime()) ? "" : d;
}

export default function ImportLogFilters({ search, setSearch, fromDate, toDate, setFromDate, setToDate, onApply }: Props) {
  const [open, setOpen] = useState(false);
  const searchRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce search → auto-apply after 400ms
  useEffect(() => {
    if (searchRef.current) clearTimeout(searchRef.current);
    searchRef.current = setTimeout(() => {
      onApply();
    }, 400);
    return () => {
      if (searchRef.current) clearTimeout(searchRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // Auto-apply immediately when dates change
  useEffect(() => {
    onApply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromDate, toDate]);

  const activeFilterCount = [search, fromDate, toDate].filter(Boolean).length;

  const handleClear = () => {
    setSearch("");
    setFromDate("");
    setToDate("");
    // onApply will fire via useEffect on state changes
  };

  const DateInputs = (
    <div className="grid grid-cols-2 gap-2">
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">From</p>
        <div className="relative">
          <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            type="date"
            className="pl-8 text-sm"
            value={toInputValue(fromDate)}
            onChange={(e) => setFromDate(fromInputValue(e.target.value))}
          />
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">To</p>
        <div className="relative">
          <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            type="date"
            className="pl-8 text-sm"
            value={toInputValue(toDate)}
            onChange={(e) => setToDate(fromInputValue(e.target.value))}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop ───────────────────────────────────────────── */}
      <div className="hidden md:flex items-end gap-3">
        {/* Search */}
        <div className="flex-1 max-w-xs space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Search</p>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search by source..."
              className="pl-8 pr-8 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Date range */}
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">From</p>
          <div className="relative">
            <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              type="date"
              className="pl-8 text-sm w-4-0"
              value={toInputValue(fromDate)}
              onChange={(e) => setFromDate(fromInputValue(e.target.value))}
            />
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">To</p>
          <div className="relative">
            <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              type="date"
              className="pl-8 text-sm w-40"
              value={toInputValue(toDate)}
              onChange={(e) => setToDate(fromInputValue(e.target.value))}
            />
          </div>
        </div>

        {/* Clear */}
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground hover:text-foreground h-9 self-end"
            onClick={handleClear}
          >
            <X className="h-3.5 w-3.5" />
            Clear
            <Badge variant="secondary" className="h-4 px-1.5 text-[10px] font-semibold">
              {activeFilterCount}
            </Badge>
          </Button>
        )}
      </div>

      {/* ── Mobile ────────────────────────────────────────────── */}
      <div className="md:hidden flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search by source..."
            className="pl-8 pr-8 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setSearch("")}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon" className="relative shrink-0">
              <Filter className="h-4 w-4" />
              {(fromDate || toDate) && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary" />}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-1">
              {DateInputs}
              {activeFilterCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1.5 text-muted-foreground"
                  onClick={() => {
                    handleClear();
                    setOpen(false);
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                  Clear all filters
                </Button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
