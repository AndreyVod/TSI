import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary" | "default";
type WeightType = "normal" | "medium" | "semibold" | "bold";

interface TextProps {
  size?: SizeType;
  color?: ColorType;
  weight?: WeightType;
  children?: React.JSX.Element;
  className?: string;
}

export const Text = (props: TextProps) => {
  const {
    size = "middle",
    color = "default",
    weight = "normal",
    children,
    className = "",
  } = props;

  const defaultClass = "flex px-4 py-2";

  const classes = {
    colors: {
      primary: "text-amber-500",
      secondary: "text-red-500",
      default: "text-gray-700",
    },
    sizes: {
      small: "text-sm",
      middle: "text-base",
      large: "text-lg",
    },
    weights: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  };

  const textClasses = `
  ${defaultClass}
    ${classes.colors[color]}
    ${classes.sizes[size]}
    ${classes.weights[weight]}
    ${className}
  `.trim();

  return <span className={textClasses}>{children}</span>;
};
