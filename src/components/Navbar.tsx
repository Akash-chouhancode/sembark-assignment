import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { observer } from "mobx-react-lite"

const Navbar = observer(() => {
  const cartStore = useContext(CartContext)

  return (
    <div
      style={{
        background: "#111",
        color: "#fff",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
     
      <h2 style={{ margin: 0 }}>🛍️ Sembark Store</h2>

      {/* Right Side */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          style={{
            ...linkStyle,
            background: "#fff",
            color: "#000",
            padding: "6px 12px",
            borderRadius: "20px",
            fontWeight: "600"
          }}
        >
          🛒 {cartStore.totalItems}
        </Link>
      </div>
    </div>
  )
})

const linkStyle: React.CSSProperties = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "14px"
}

export default Navbar