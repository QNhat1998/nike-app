import * as React from "react";
import { cn } from "@/lib/utils";
import { Input, Label } from "@/components/atoms";

export interface InputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  containerClassName?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      className,
      containerClassName,
      label,
      leftIcon,
      rightIcon,
      error,
      id,
      required,
      ...props
    },
    ref
  ) => {
    return (
      <div
        className={cn("flex flex-col gap-space-2 w-full", containerClassName)}
      >
        {label && (
          <Label
            htmlFor={id}
            className="text-sm font-medium text-foreground cursor-pointer flex items-center gap-1"
          >
            {label}
            {required && <span className="text-destructive">*</span>}
          </Label>
        )}
        <div className="relative flex flex-col w-full gap-space-1">
          <div className="relative flex items-center group w-full">
            {leftIcon && (
              <div className="absolute left-space-4 text-foreground pointer-events-none z-10">
                {leftIcon}
              </div>
            )}
            <Input
              ref={ref}
              id={id}
              required={required}
              aria-invalid={error ? "true" : "false"}
              className={cn(
                "h-10 rounded-[24px] bg-muted border-none text-base font-medium placeholder:text-muted-foreground placeholder:font-medium focus-visible:ring-0 focus-visible:bg-accent-hover hover:bg-accent-hover transition-colors duration-200",
                error && "bg-red-50 focus-visible:bg-red-50 hover:bg-red-50",
                leftIcon && "pl-12",
                rightIcon && "pr-12",
                className
              )}
              {...props}
            />
            {rightIcon && (
              <div className="absolute right-space-4 text-foreground pointer-events-none z-10">
                {rightIcon}
              </div>
            )}
          </div>
          {error && (
            <p className="text-[12px] text-destructive font-medium pl-space-4">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);

InputField.displayName = "InputField";

export { InputField };
