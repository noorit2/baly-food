import {
  CirclePercent,
  Funnel,
  Motorbike,
  Package,
  StarIcon,
} from "lucide-react";
import { CustomButton } from "../../../shared/ui";
import { restaurantsList } from "../data/restaurantsList";
import RestaurantCard from "./RestaurantCard";

function RestaurantsList() {
  return (
    <section className="grid section px-0! gap-2 relative overflow-visible">
      <ul className="flex gap-2 section overflow-x-scroll py-0.5! w-fit no-scrollbar sticky top-[60px] z-30">
        <li className="shrink-0">
          <CustomButton title="تصفية" Icon={Funnel} iconPosition="left"  className="bg-surface-2 shadow-xs"/>
        </li>
        <li className="shrink-0">
          <CustomButton
            Icon={() => <img src="/shared/bpro.svg" width={30} height={24} />}
            aria-label="Pro Restaurants"
            className="bg-surface-2 shadow-xs"
          />
        </li>
        <li className="shrink-0">
          <CustomButton title="خصم" Icon={CirclePercent} iconPosition="left" className="bg-surface-2 shadow-xs" />
        </li>
        <li className="shrink-0">
          <CustomButton
            title={"توصيل مجاني"}
            Icon={Motorbike}
            iconPosition="left"
            className="bg-surface-2 shadow-xs"
          />
        </li>
        <li className="shrink-0">
          <CustomButton
            title="الأعلى تقييماً"
            Icon={() => (
              <StarIcon
                fill="gold"
                stroke="gold"
                strokeWidth={2}
                className="w-4 h-4 order-1 "
              />
            )}
            className="bg-surface-2 shadow-xs"
          />
        </li>
        <li className="shrink-0">
          <CustomButton title="جديد" Icon={Package} iconPosition="left" className="bg-surface-2 shadow-xs" />
        </li>
      </ul>
      <ul className=" grid grid-cols-1 section py-0! xss:grid-cols-2 gap-2 ">
       {restaurantsList.map((restaurant) => (
        <li key={restaurant.id} className="shrink-0">
          <RestaurantCard {...restaurant} />
        </li>
       ))}
        
      </ul>
    </section>
  );
}

export default RestaurantsList;
