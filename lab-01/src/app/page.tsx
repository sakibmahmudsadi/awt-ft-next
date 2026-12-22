import { products } from "@/data/products"
import styles from "./page.module.css"

export default function Home() {
    const totalProducts = products.length

    let activeProducts = 0
    let totalStock = 0

    for (const p of products) {
        if (p.isActive) {
            activeProducts = activeProducts + 1
        }
        totalStock = totalStock + p.stock
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>Product Inventory Dashboard</h1>
            <p className={styles.tagline}>Manage products</p>

            <div className={styles.stats}>
                <div className={styles.stat}>
                    <p className={styles.number}>{totalProducts}</p>
                    <p>Total Products</p>
                </div>
                <div className={styles.stat}>
                    <p className={styles.number}>{activeProducts}</p>
                    <p>Active Products</p>
                </div>
                <div className={styles.stat}>
                    <p className={styles.number}>{totalStock}</p>
                    <p>Total Stock</p>
                </div>
            </div>
        </div>
    )
}
