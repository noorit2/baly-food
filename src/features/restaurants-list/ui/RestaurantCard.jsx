import { CirclePercent, Clock, Motorbike, StarIcon } from "lucide-react";
import { moneyFormatter } from "../../../shared/utils";
import { CustomButton } from "../../../shared/ui";

function RestaurantCard({name,location,minDeliveryTime,maxDeliveryTime,deliveryFee,rating,discount,imageUrl,backGroundImageUrl,pro}) {
    return ( 
         <a className="shadow flex flex-row xss:flex-col rounded-xl overflow-clip">
          <div
            className="h-20 p-1 w-[45%] min-w-[125px] xss:min-w-full relative  xss:w-full bg-accent-1 z-1"
            style={{
              backgroundImage:"url("+backGroundImageUrl+")",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="w-full h-full mix-blend-color -mt-1 -ms-1 transition-all duration-200 bg-accent-2/40 z-1 absolute"></div>
            <div className="w-full relative h-full   z-2">
            { discount &&  <span
                className="absolute top-0 right-0 bg-accent-3 rounded-3xl border border-white text-white text-xxs p-0.5 px-[3px] hidden xss:inline "
                aria-label={discount + "خصم %"}
              >
                {discount}%
              </span>}
            {pro &&  <CustomButton
                title="توصيل مجاني"
                Icon={() => (
                  <img src="/shared/bpro-white.svg" width={20} height={20} />
                )}
                iconPosition="left"
                className={
                  "border-white bg-accent-1 py-0.5  h-fit absolute top-0 left-0 text-xxs text-white "
                }
                type="span"
                aria-label="توصيل مجاني"
              />}
              <img
                src={imageUrl}
                alt={name}
                width={35}
                height={35}
                className="absolute bottom-0 right-0 bg-white rounded-md"
              />
              <CustomButton
                title={rating.toString()}
                Icon={() => (
                  <StarIcon
                    fill="gold"
                    stroke="gold"
                    strokeWidth={2}
                    className="w-4 h-4"
                  />
                )}
                className={
                  "bg-white border-white p-0.5 gap-0.5 text-[#ffd700] text-xs absolute bottom-0 left-0 h-fit hidden xss:grid"
                }
                type="span"
                aria-label={rating + " التقييم"}
              />
            </div>
          </div>
          <div className="grid gap-1 p-1 pb-2">
            <h3 className="text-xs font-bold overflow-hidden text-ellipsis whitespace-nowrap max-w-full">
            {name + " - " + location}
            </h3>
            <div className="flex flex-row  gap-2 xss:gap-1">
              <CustomButton
                title={minDeliveryTime + " - " + maxDeliveryTime + " " + "د"}
                iconPosition="left"
                variant="text"
                type="span"
                Icon={() => <Clock className="w-3 h-3 xs:w-4 xs:h-4" />}
                className="p-0 m-0 text-xxs xs:text-xs w-fit shrink-0"
                aria-label={"وقت توصيل بمدة " + minDeliveryTime + " إلى " + maxDeliveryTime + " دقيقة"}
              />
            
              <span className="w-px hidden xss:inline h-full bg-border-2"></span>
              <CustomButton
                title={moneyFormatter(deliveryFee)}
                iconPosition="left"
                Icon={() => <Motorbike className="w-3 h-3 xs:w-4 xs:h-4" />}
                variant="text"
                type="span"
                className="p-0 m-0 text-xxs  xs:text-xs w-fit shrink-0"
                aria-label={"رسوم التوصيل " + moneyFormatter(deliveryFee)}
              />
            </div>
            <div className="flex flex-row gap-2 xss:hidden">
            <CustomButton 
              title={rating.toString()}
              iconPosition="left"
              Icon={() => (
                <StarIcon
                  fill="gold"
                  stroke="gold"
                  strokeWidth={2}
                  className="w-3 h-3"
                />
              )}
              variant="text"
              type="span"
              className="p-0 m-0 text-xxs  xss:hidden w-fit shrink-0"
              aria-label={"التقييم " + rating}
              />
              <CustomButton 
              title={discount + "%"}
              iconPosition="left"
              Icon={()=><CirclePercent  className="w-3 h-3 text-accent-3"/>}
              variant="text"
              type="span"
              className="p-0 m-0 text-xxs  xss:hidden w-fit shrink-0"
                aria-label={discount + "خصم %"}
              />
            </div>
          </div>
        </a> );
}

export default RestaurantCard;