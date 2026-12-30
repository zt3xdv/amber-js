import { useState } from "react";

interface PromptDialogProps {
  title: string;
  placeholder: string;
  initialValue?: string;
  confirmLabel: string;
  error?: string;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}

export function PromptDialog({
  title,
  placeholder,
  initialValue = "",
  confirmLabel,
  error,
  onSubmit,
  onCancel,
}: PromptDialogProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <div
      className="dialog-overlay"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <span className="dialog-title">{title}</span>
        <input
          className="dialog-input"
          autoFocus
          value={value}
          placeholder={placeholder}
          spellCheck={false}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSubmit(value.trim());
            if (event.key === "Escape") onCancel();
          }}
        />
        {error && <span className="files-error">{error}</span>}
        <div className="dialog-actions">
          <button type="button" className="button button-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="button" onClick={() => onSubmit(value.trim())}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}