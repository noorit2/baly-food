import { House, Icon, Package, ShoppingCart, TicketPercent, User } from "lucide-react";

export const FooterNavigations = [
    {
        label:"الرئيسية",
        href:"/",
        isActive:true,
        Icon: House
    },
    {
        label:"الطلبات",
        href:"/orders",
        isActive:false,
        Icon: Package
    },
    {
        label:"السلة",
        href:"/cart",
        isActive:false,
        Icon:ShoppingCart
    },
    {
        label:"القسائم",
        href:"/vouchers",
        isActive:false,
        Icon:TicketPercent
    },
    {
        label:"الحساب",
        href:"/account",
        isActive:false,
        Icon:User
    }
]