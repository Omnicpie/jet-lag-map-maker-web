import type { ChangeEventHandler } from "react";
import "./Textarea.css";

type TextareaProps = {
  label?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLTextAreaElement, HTMLTextAreaElement>;
  placeholder?: string;
};

const Textarea = ({ label, value, onChange, placeholder }: TextareaProps) => {
  return (
    <>
      {label ? <label htmlFor={label}>{label}</label> : null}
      <textarea
        className="textarea"
        onChange={onChange}
        id={label}
        value={value}
        placeholder={placeholder}
      />
    </>
  );
};

export default Textarea;
