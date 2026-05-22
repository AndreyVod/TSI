import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary";

interface ButtonProps {
  size: SizeType;
  color: ColorType;
  title: string;
  onClick: () => void;
  disabled?: boolean;
  children?: React.JSX.Element;
}

export const Button = (props: ButtonProps) => {
  const { size, color, title, onClick, disabled = false, children } = props;
  const defaultClass =
    "flex items-center rounded-2 h-[40px] w-[max-content] px-4 py-2";

  const classes = {
    colors: {
      primary: {
        button: "bg-blue-500",
        text: "text-red",
      },
      secondary: {
        button: "bg-red-500",
        text: "text-white",
      },
    },
    sizes: {
      small: "rounded-[100px] font-sm",
      middle: "rounded-[14px] font-base",
      large: "rounded-[16px] font-base min-h-[56px]",
    },
  };

  const buttonClasses = `
    ${defaultClass}
    ${classes.colors[color].button}
    ${classes.sizes[size]}
    ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
  `.trim();

  return (
    <button
      className={buttonClasses}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      title={title}
    >
      {children || title}
    </button>
  );
};
