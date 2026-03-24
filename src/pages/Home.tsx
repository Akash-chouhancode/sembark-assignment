import { useEffect, useState } from "react"
import { Product } from "../types/Product"
import {
  getProducts,
  getCategories,
  getProductsByCategory
} from "../services/api"
import { Link, useNavigate, useLocation } from "react-router-dom"

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [sortOrder, setSortOrder] = useState("")
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const location = useLocation()

  // 🔹 Read URL params on load
  useEffect(() => {
    const params = new URLSearchParams(location.search)

    const categoryParam = params.get("category")
    const sortParam = params.get("sort")

    if (categoryParam) {
      setSelectedCategories(categoryParam.split(","))
    }

    if (sortParam) {
      setSortOrder(sortParam)
    }
  }, [])

  // 🔹 Fetch categories
  useEffect(() => {
    getCategories().then(setCategories)
  }, [])

  // 🔹 Fetch products based on filters
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)

      if (selectedCategories.length === 0) {
        const data = await getProducts()
        setProducts(data)
      } else {
        const results = await Promise.all(
          selectedCategories.map((cat) =>
            getProductsByCategory(cat)
          )
        )

        const merged = results.flat()
        setProducts(merged)
      }

      setLoading(false)
    }

    fetchProducts()

    // 🔹 Update URL
    const params = new URLSearchParams()

    if (selectedCategories.length > 0) {
      params.set("category", selectedCategories.join(","))
    }

    if (sortOrder) {
      params.set("sort", sortOrder)
    }

    navigate(`?${params.toString()}`, { replace: true })

  }, [selectedCategories, sortOrder])

  // 🔹 Toggle category
  const handleCategoryChange = (category: string) => {
    let updated = [...selectedCategories]

    if (updated.includes(category)) {
      updated = updated.filter((c) => c !== category)
    } else {
      updated.push(category)
    }

    setSelectedCategories(updated)
  }

  // 🔹 Search + Sorting
  let filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (sortOrder === "low") {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortOrder === "high") {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>

  return (
    <div style={{ padding: "20px" }}>
      <h1>Explore Products</h1>

      {/* 🔹 Search + Sort */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>

      {/* 🔹 Category Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            style={{
              padding: "8px 12px",
              borderRadius: "20px",
              border: "1px solid #ccc",
              cursor: "pointer",
              background: selectedCategories.includes(cat) ? "#000" : "#f5f5f5",
              color: selectedCategories.includes(cat) ? "#fff" : "#000"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔹 Products */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px"
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              background: "#fff",
              padding: "10px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", height: "150px", objectFit: "contain" }}
            />

            <h4>{product.title}</h4>
            <p>${product.price}</p>

            <Link to={`/product/${product.id}/details`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home