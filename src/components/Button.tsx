import React from "react";
import type { LucideIcon } from "lucide-react";

interface CustomButtonProps {
  label?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  onClick?: () => void;
  height?: string;
  width?: string;
  bgColor?: string;
  textColor?: string;
  hoverBgColor?: string;
  disabled?: boolean;
  className?: string;

  // ✅ NEW
  iconSize?: number;
  leftIconSize?: number;
  rightIconSize?: number;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onClick,
  height = "40px",
  width = "auto",
  bgColor = "transparent",
  textColor = "#ffffff",
  hoverBgColor = "rgba(255,255,255,0.1)",
  disabled = false,
  className = "",
  iconSize = 16,
  leftIconSize,
  rightIconSize,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 px-4 font-medium transition-all duration-200 ${className}`}
      style={{
        height,
        width,
        backgroundColor: bgColor,
        color: textColor,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = hoverBgColor;
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = bgColor;
        }
      }}
    >
      {LeftIcon && (
        <LeftIcon size={leftIconSize ?? iconSize} />
      )}

      {label && <span>{label}</span>}

      {RightIcon && (
        <RightIcon size={rightIconSize ?? iconSize} />
      )}
    </button>
  );
};

export default CustomButton;