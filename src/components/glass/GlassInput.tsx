import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string };
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string };

export const GlassInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, id, ...rest }, ref) => {
    const autoId = id ?? rest.name;
    return (
      <div className="field">
        {label && <label htmlFor={autoId}>{label}</label>}
        <input
          ref={ref}
          id={autoId}
          className={cn("input", className)}
          {...rest}
        />
      </div>
    );
  }
);
GlassInput.displayName = "GlassInput";

export const GlassTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className, id, ...rest }, ref) => {
    const autoId = id ?? rest.name;
    return (
      <div className="field">
        {label && <label htmlFor={autoId}>{label}</label>}
        <textarea
          ref={ref}
          id={autoId}
          className={cn("textarea", className)}
          {...rest}
        />
      </div>
    );
  }
);
GlassTextarea.displayName = "GlassTextarea";
