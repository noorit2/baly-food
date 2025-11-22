import { cn } from "../utils"


const CustomButton= ({
  className,
  variant = "filled",
  title,
  Icon,
  iconPosition = "left",
  iconSize = "medium",
  type = "button",
  ...props
}) => {
  const Comp = type === "link" ? "a" : type

  return (
    <Comp
      className={cn(
        "px-2 py-1 h-full text-sm md:text-md text-primary-text grid rounded-xl justify-center items-center transition-all duration-200",

        variant === "outlined" &&
          "",

        variant === "filled" &&
          "bg-surface-1 border border-border-1 rounded-3xl",
        variant === "text" && "bg-transparent",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "inline-flex z-1 relative flex-wrap justify-center uppercase overflow-hidden items-center gap-2 min-w-fit",
          
        )}
      >
        {Icon && (
          <Icon
            strokeWidth={1}
            className={cn(
              "text-primary-text",
              iconPosition === "left" ? "order-1" : "order-3",
              iconSize === "small"
                ? "w-3 h-3"
                : iconSize === "medium"
                ? "w-4 h-4"
                : "w-5 h-5"
            )}
          />
        )}

        {title && <span className="min-w-fit order-2">{title}</span>}
      </span>
    </Comp>
  )
}

export default CustomButton;
