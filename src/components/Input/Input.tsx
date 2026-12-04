import type {
  ChangeEventHandler,
  FocusEventHandler,
  HTMLInputTypeAttribute,
} from "react";
import "./Input.css";

type InputProps = {
  placeholder?: string;
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  className?: string;
  value: string;
  label?: string;
  wrapped?: boolean;
  disabled?: boolean;
  type?: HTMLInputTypeAttribute;
  min?: number;
  max?: number;
  step?: number;
};

const Input = ({
  placeholder,
  onChange,
  onBlur,
  onFocus,
  className = "",
  value,
  label,
  wrapped = false,
  disabled = false,
  type = undefined,
  min,
  max,
  step,
}: InputProps) => {
  if (wrapped) {
    return (
      <div className="input-wrapper">
        {label ? <label htmlFor={label}> {label}</label> : null}
        <input
          onChange={onChange}
          className={`input ${className}`}
          value={value}
          placeholder={placeholder}
          id={label}
          disabled={disabled}
          onBlur={onBlur}
          onFocus={onFocus}
          type={type}
          min={min}
          max={max}
          step={step}
        />
      </div>
    );
  }

  return (
    <>
      {label ? <label htmlFor={label}> {label}</label> : null}
      <input
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        className={`input ${className}`}
        value={value}
        placeholder={placeholder}
        id={label}
        min={min}
        max={max}
        step={step}
      />
    </>
  );
};

export default Input;
