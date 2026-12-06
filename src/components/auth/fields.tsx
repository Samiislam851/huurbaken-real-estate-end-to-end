"use client";

import { useState, type InputHTMLAttributes } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const inputClass =
  "h-12 w-full rounded-lg border border-gray-300 bg-white px-4 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brandLight/40";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

export const TextField = ({ id, label, ...input }: FieldProps) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm text-gray-500">
      {label}
    </label>
    <input id={id} name={id} className={inputClass} {...input} />
  </div>
);

interface PasswordFieldProps extends FieldProps {
  showLabel: string;
  hideLabel: string;
}

export const PasswordField = ({ id, label, showLabel, hideLabel, ...input }: PasswordFieldProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-gray-500">
        {label}
      </label>
      <div className="relative">
        <input id={id} name={id} type={visible ? "text" : "password"} className={`${inputClass} pe-12`} {...input} />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          className="absolute inset-y-0 end-0 flex w-12 items-center justify-center rounded-e-lg text-gray-400 hover:text-brand focus:outline-none focus-visible:text-brand"
        >
          {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      </div>
    </div>
  );
};

export const SubmitButton = ({ children }: { children: string }) => (
  <button
    type="submit"
    className="h-12 w-full rounded-lg bg-brandDark font-medium text-white transition-colors hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brandLight focus-visible:ring-offset-2"
  >
    {children}
  </button>
);

// Shown after submit while authentication is not wired up yet.
export const PreviewNotice = ({ message }: { message: string }) => (
  <p role="status" className="rounded-lg bg-brandPale px-4 py-3 text-sm text-brandDark">
    {message}
  </p>
);
