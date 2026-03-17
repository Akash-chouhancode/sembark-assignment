import { useEffect, useState } from "react"
import { Product } from "../types/Product"
import { getProducts, getCategories, getProductsByCategory } from "../services/api"
import { Link } from "react-router-dom"
import ProductSkeleton from "../components/ProductSkeleton"
const btnStyle: React.CSSProperties = {
  padding: "8px 14px",
  borderRadius: "20px",
  border: "1px solid #ddd",
  background: "#f9f9f9",
  cursor: "pointer",
  fontSize: "13px"
}
function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState<boolean>(true)
const [search, setSearch] = useState("")
const [sortOrder, setSortOrder] = useState("")

let filteredProducts = products.filter((p) =>
  p.title.toLowerCase().includes(search.toLowerCase())
)

if (sortOrder === "low") {
  filteredProducts.sort((a, b) => a.price - b.price)
} else if (sortOrder === "high") {
  filteredProducts.sort((a, b) => b.price - a.price)
}
  useEffect(() => {
    const fetchData = async () => {
      const productsData = await getProducts()
      const categoriesData = await getCategories()

      setProducts(productsData)
      setCategories(categoriesData)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleCategoryChange = async (category: string) => {
    setLoading(true)

    if (category === "all") {
      const data = await getProducts()
      setProducts(data)
    } else {
      const data = await getProductsByCategory(category)
      setProducts(data)
    }

    setLoading(false)
  }

 if (loading) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  )
}

  return (
    <div style={{ padding: "20px" }}>
      <h1
  style={{
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "20px"
  }}
>
  Explore Products
</h1>
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "10px"
  }}
>
  {/* Search */}
  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      padding: "10px",
      width: "250px",
      borderRadius: "8px",
      border: "1px solid #ddd"
    }}
  />

  {/* Sorting */}
  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
    style={{
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ddd"
    }}
  >
    <option value="">Sort</option>
    <option value="low">Price: Low → High</option>
    <option value="high">Price: High → Low</option>
  </select>
</div>

      {/* Category Filter */}
     <div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px"
  }}
>
  <button
    onClick={() => handleCategoryChange("all")}
    style={btnStyle}
  >
    All
  </button>

  {categories.map((cat) => (
    <button
      key={cat}
      onClick={() => handleCategoryChange(cat)}
      style={btnStyle}
    >
      {cat}
    </button>
  ))}
</div>


      {/* Product Grid */}
    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "24px"
  }}
>
        {filteredProducts.map((product) => (
         <div
  key={product.id}
  style={{
    background: "#fff",
    borderRadius: "12px",
    padding: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "0.3s",
    cursor: "pointer"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-5px)"
    e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)"
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)"
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
  }}
>
  <img
    src={product.image}
    alt={product.title}
    style={{
      width: "100%",
      height: "180px",
      objectFit: "contain",
      marginBottom: "10px"
    }}
  />

  <h4
    style={{
      fontSize: "14px",
      fontWeight: "600",
      minHeight: "40px"
    }}
  >
    {product.title}
  </h4>

  <p
    style={{
      fontSize: "18px",
      fontWeight: "bold",
      color: "#111"
    }}
  >
    ${product.price}
  </p>

  <Link
    to={`/product/${product.id}/details`}
    style={{
      display: "inline-block",
      marginTop: "10px",
      padding: "8px 12px",
      background: "#000",
      color: "#fff",
      textDecoration: "none",
      borderRadius: "6px",
      fontSize: "13px"
    }}
  >
    View Details
  </Link>
</div>
        ))}
      </div>
    </div>
  )
}

export default Home