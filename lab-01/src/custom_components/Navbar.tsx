"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./Navbar.module.css"

const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/help", label: "Help" },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className={styles.nav}>
            {links.map((link) => {
                const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={isActive ? styles.active : styles.link}
                    >
                        {link.label}
                    </Link>
                )
            })}
        </nav>
    )
}



