import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { observer } from "mobx-react-lite"

const Cart = observer(() => {
  const cartStore = useContext(CartContext)

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Cart</h1>

      {cartStore.cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cartStore.cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "8px"
              }}
            >
              <h4>{item.title}</h4>
              <p>${item.price}</p>

              <button onClick={() => cartStore.removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <hr />

          <h2>Total Items: {cartStore.totalItems}</h2>
          <h2>Total Price: ${cartStore.totalPrice}</h2>
        </>
      )}
    </div>
  )
})

export default Cart