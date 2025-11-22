import { cn } from "../../../shared/utils";

function FooterItem({ Icon, label, href, isActive }) {
  return (
    <a
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "grid gap-1  w-full justify-items-center ",
        isActive && "text-accent-3"
      )}
    >
      {Icon && <Icon className="w-6 h-6" />}
      <span href={href} className="text-xs">
        {label}
      </span>
    </a>
  );
}

export default FooterItem;
