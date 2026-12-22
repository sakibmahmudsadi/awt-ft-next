import { products } from "@/data/products"
import ProductCard from "@/custom_components/ProductCard"
import styles from "./products.module.css"

export default function ProductsPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>Products</h1>

            <div className={styles.grid}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}
