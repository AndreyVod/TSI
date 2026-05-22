import React from "react";

type SizeType = "small" | "middle" | "large";
type VariantType = "outlined" | "filled";

interface InputProps {
  size?: SizeType;
  variant?: VariantType;
  placeholder?: string;
  disabled?: boolean;
}

export const Input = (props: InputProps) => {
  const {
    size = "middle",
    variant = "outlined",
    placeholder = "",
    disabled = false,
  } = props;

  const classes = {
    variants: {
      outlined: {
        input:
          "border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
      },
      filled: {
        input:
          "border-0 bg-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-200",
      },
    },
    sizes: {
      small: "px-3 py-1.5 text-sm rounded-lg",
      middle: "px-4 py-2 text-base rounded-lg",
      large: "px-5 py-2.5 text-lg rounded-xl",
    },
  };

  const baseClasses = "w-full transition-all duration-200 outline-none";

  const inputClasses = `
    ${baseClasses}
    ${classes.variants[variant].input}
    ${classes.sizes[size]}
    ${disabled ? "bg-gray-50 text-gray-400 cursor-not-allowed" : "hover:border-gray-400"}
  `.trim();

  return (
    <input
      className={inputClasses}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};
