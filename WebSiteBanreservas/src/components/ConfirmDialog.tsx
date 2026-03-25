import { Employee } from "@shared/interfaces/Employee";
import "styles/primaryButtonStyle.css";

interface Props {
  open: any;
  employee: Employee | null;
  onConfirm: any;
  onCancel: any;
  loading: any;
}

const primaryBtnStyle = {
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "10px 24px",
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: "0.03em",
  cursor: "pointer",
  fontFamily: "'DM Sans', sans-serif",
  boxShadow: "0 2px 12px rgba(37,99,235,0.25)",
  transition: "opacity 0.2s, transform 0.15s",
};

const secondaryBtnStyle = {
  background: "#fff",
  color: "#64748b",
  border: "1.5px solid #e2e8f0",
  borderRadius: 8,
  padding: "10px 20px",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "'DM Sans', sans-serif",
  transition: "background 0.2s",
};

export const ConfirmDialog = ({ open, employee, onConfirm, onCancel, loading }: Props) => {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1100,
        background: "rgba(15,23,42,0.45)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #fecaca",
          borderRadius: 14,
          padding: "32px 36px",
          width: 380,
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 14 }}>⚠️</div>
        <h3
          style={{
            margin: "0 0 8px",
            color: "#0f172a",
            fontFamily: "'DM Serif Display', serif",
            fontSize: 20,
          }}
        >
          ¿Borrar empleado?
        </h3>
        <p
          style={{
            color: "#64748b",
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            margin: "0 0 24px",
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: "#1e293b" }}>
            {employee?.firstName} {employee?.lastName}
          </strong>{" "}
          será borrado de manera permanente.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onCancel} style={secondaryBtnStyle}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{
              ...primaryBtnStyle,
              background: "linear-gradient(135deg, #dc2626, #b91c1c)",
              boxShadow: "0 2px 12px rgba(220,38,38,0.25)",
            }}
          >
            {loading ? "Borrando…" : "Borrar"}
          </button>
        </div>
      </div>
    </div>
  );
};
