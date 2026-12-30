import type { CompilerTab } from "../../types/amber";

const tabs: { id: CompilerTab; label: string }[] = [
  { id: "build", label: "Build" },
  { id: "check", label: "Check" },
  { id: "files", label: "Files" },
];

interface TabsProps {
  active: CompilerTab;
  onChange: (tab: CompilerTab) => void;
}

export function Tabs({ active, onChange }: TabsProps) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={
            active === tab.id ? "tab tab-active" : "tab"
          }
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}