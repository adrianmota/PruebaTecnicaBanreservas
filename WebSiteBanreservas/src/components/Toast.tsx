export const Toast = ({ toasts }: any) => {
  return (
    <div style={{
      position: "fixed", top: 24, right: 24, zIndex: 9999,
      display: "flex", flexDirection: "column", gap: 10,
    }}>
      {toasts.map((t: any) => (
        <div key={t.id} style={{
          background: t.type === "error" ? "#fff1f0" : "#f0fdf4",
          color: t.type === "error" ? "#c0392b" : "#166534",
          padding: "12px 20px",
          borderRadius: 10,
          fontSize: 14,
          fontFamily: "'DM Sans', sans-serif",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          borderLeft: `4px solid ${t.type === "error" ? "#e74c3c" : "#22c55e"}`,
          animation: "slideIn 0.3s ease",
          minWidth: 220,
          fontWeight: 500,
        }}>
          {t.message}
        </div>
      ))}
    </div>
  );
}