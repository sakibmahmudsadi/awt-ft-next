import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"
import { Product } from "@/types/product"

export function generateStaticParams() {
    const params = []

    for (const p of products) {
        params.push({ id: String(p.id) })
    }

    return params
}

export default async function ProductDetailsPage({ params }: PageProps<"/products/[id]">) {
    const { id } = await params

    let product: Product | null = null

    for (const p of products) {
        if (p.id === Number(id)) {
            product = p
        }
    }

    if (product === null) {
        notFound()
    }

    return (
        <div style={{ padding: "16px" }}>
            <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>{product.name}</h1>

            <p>ID: {product.id}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <br />
            <Link href="/products" style={{ color: "var(--color-primary)" }}>
                Back to products
            </Link>
        </div>
    )
}
