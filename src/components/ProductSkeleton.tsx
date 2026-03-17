function ProductSkeleton() {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >
      <div style={skeletonBox} />
      <div style={{ ...skeletonLine, width: "80%" }} />
      <div style={{ ...skeletonLine, width: "40%" }} />
    </div>
  )
}

const skeletonBox: React.CSSProperties = {
  width: "100%",
  height: "180px",
  background: "#eee",
  borderRadius: "8px",
  marginBottom: "10px",
  animation: "pulse 1.5s infinite"
}

const skeletonLine: React.CSSProperties = {
  height: "12px",
  background: "#eee",
  borderRadius: "6px",
  marginBottom: "8px",
  animation: "pulse 1.5s infinite"
}

export default ProductSkeleton