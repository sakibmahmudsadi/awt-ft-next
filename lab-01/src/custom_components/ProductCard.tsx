import Link from "next/link"
import { Product } from "@/types/product"
import styles from "./ProductCard.module.css"

type ProductCardProps = {
    product: Product,
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <h2 className={styles.name}>{product.name}</h2>
            <p className={styles.category}>{product.category}</p>

            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>

            <p className={styles.description}>
                {product.description ?? "No description"}
            </p>

            <p className={product.isActive ? styles.active : styles.inactive}>
                {product.isActive ? "Active" : "Inactive"}
            </p>

            <Link href={`/products/${product.id}`}>
                View details
            </Link>
        </div>
    )
}
