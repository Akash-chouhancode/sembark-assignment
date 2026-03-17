import { useEffect, useState, useContext } from "react"
import { useParams, Link } from "react-router-dom"
import { Product } from "../types/Product"
import { getProductById } from "../services/api"
import { CartContext } from "../context/CartContext"
import { observer } from "mobx-react-lite"
function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  const cartStore = useContext(CartContext)

  useEffect(() => {
    const fetchProduct = async () => {
      if (id) {
        const data = await getProductById(Number(id))
        setProduct(data)
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    if (product) {
      cartStore.addToCart(product)
    }
  }

  if (loading) return <h2>Loading...</h2>
  if (!product) return <h2>Product not found</h2>

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">⬅ Back to Home</Link>

      <div
  style={{
    display: "flex",
    gap: "40px",
    marginTop: "30px",
    flexWrap: "wrap",
    alignItems: "center"
  }}
>
  <img
    src={product.image}
    alt={product.title}
    style={{
      width: "300px",
      height: "300px",
      objectFit: "contain",
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}
  />

  <div style={{ maxWidth: "500px" }}>
    <h2 style={{ fontSize: "24px", fontWeight: "700" }}>
      {product.title}
    </h2>

    <p style={{ color: "#555", margin: "10px 0" }}>
      {product.description}
    </p>

    <h3 style={{ fontSize: "22px", marginBottom: "15px" }}>
      ${product.price}
    </h3>

    <button
      onClick={handleAddToCart}
      style={{
        padding: "10px 18px",
        background: "#000",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      Add to Cart
    </button>
  </div>
</div>
    </div>
  )
}

export default observer(ProductDetails)