import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { observer } from "mobx-react-lite"
import { Link } from "react-router-dom"

const Footer = observer(() => {
  const cartStore = useContext(CartContext)

  return (
 <div style={{
  textAlign: "center",
  padding: "15px",
  background: "#111",
  color: "#fff",
  marginTop: "40px"
}}>
  © 2026 Sembark Store. All rights reserved.
</div>
  )
})

export default Footer