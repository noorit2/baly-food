import { House, MapPin, Search } from "lucide-react";
import { CustomButton } from "../../../shared/ui";
import React from "react";
import { cn } from "../../../shared/utils";

function Navbar() {
  const [expanded, setExpanded] = React.useState(false);
  const [reachedFilters, setReachedFilters] = React.useState(false);
  const handleScroll = () => {
    if (window.scrollY > 2) setExpanded(true);
    else setExpanded(false);
    if (window.scrollY > 8) setReachedFilters(true);
    else setReachedFilters(false);
  };

  React.useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "bg-white fixed w-full h-[50px] shadow-md top-0 z-10 transition-all duration-600",
        expanded && "blurry-background",
        reachedFilters && "h-[100px]"
      )}
    >
      <ul className={cn("flex justify-between gap-1 content-center p-3")}>
        <li className="shrink-0">
          <CustomButton
            asChild={true}
            type="link"
            Icon={() => (
              <img
                src="/shared/bpro.svg"
                width={36}
                height={24}
                alt="Pro Restaurants"
              />
            )}
            href="/ProRestaurants"
            aria-label="Pro Restaurants"
          ></CustomButton>
        </li>
        {/* <li className="shrink-2">
                <CustomButton 
                 Icon={MapPin}
                 iconPosition="left"
                 type="link"
                 title="Your Locationnnnnnnnnnnnnnn"
                 className={" max-w-30"}
                 href="/location"
                 >
                </CustomButton>
            </li> */}
        <div className="flex gap-1 shrink-0">
          <li>
            <CustomButton
              className={"h-full"}
              Icon={Search}
              iconSize="large"
            ></CustomButton>
          </li>
          <li>
            <CustomButton
              asChild={true}
              Icon={House}
              iconSize="large"
              type="link"
              href="/"
              aria-label="Home"
            ></CustomButton>
          </li>
        </div>
      </ul>
    </nav>
  );
}

export default Navbar;
