import { FooterNavigations } from "../data/footerNavigations";
import FooterItem from "./FooterItem";

function Footer() {
    return ( <footer className="p-4 fixed bottom-0 w-full blurry-background z-10">
        <ul className="flex gap-3">
            {
                FooterNavigations.map((footerNav)=>(
                    <li key={footerNav.label} className="flex-1">
                   <FooterItem  {...footerNav} />
                   </li>
                ))
            }
        </ul>
    </footer> );
}

export default Footer;