import { ThemeToggle } from "@/components/theme-toggle";
import { AccentPicker } from "@/components/accent-picker";
import { IconSearch } from "@/components/icons";

export function Topbar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line bg-bg-primary px-4">
      <div className="flex items-center gap-2">
        <div className="bg-accent-gradient flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-white shadow-sm">
          W
        </div>
        <span className="text-sm font-semibold text-fg-primary">
          WyA <span className="font-normal text-fg-tertiary">Operations</span>
        </span>
      </div>

      <div className="ml-4 hidden flex-1 md:flex">
        <div className="flex w-full max-w-md items-center gap-2 rounded-md border border-line bg-bg-secondary px-3 py-1.5 text-sm text-fg-tertiary">
          <IconSearch className="h-4 w-4" />
          <span>Buscar cliente o RUT...</span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <AccentPicker />
        <ThemeToggle />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-tertiary text-xs font-medium text-fg-secondary">
            JA
          </div>
          <span className="hidden text-sm text-fg-secondary lg:block">Jun A.</span>
        </div>
      </div>
    </header>
  );
}
