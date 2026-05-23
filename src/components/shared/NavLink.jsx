'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children }) => {
    const pathName=usePathname();
     const isActive = pathName==href;
    return (
        <Link href={href} className={`${isActive ? "bg-blue-400 text-white p-1 rounded" : " "}`}>
            {children}
        </Link>
    );
};

export default NavLink;