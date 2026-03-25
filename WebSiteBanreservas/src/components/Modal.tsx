interface Props {
  open: any;
  title: any;
  form: any;
  onChange: any;
  onSubmit: any;
  onClose: any;
  loading: any;
}

const GENDER_OPTIONS = ["Masculino", "Femenino"];

const inputStyle: any = {
  background: "#f8fafc",
  border: "1.5px solid #e2e8f0",
  borderRadius: 8,
  color: "#1e293b",
  padding: "10px 14px",
  fontSize: 14,
  fontFamily: "'DM Sans', sans-serif",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  width: "100%",
  boxSizing: "border-box",
};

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


export const Modal = ({ open, title, form, onChange, onSubmit, onClose, loading }: Props) => {
  if (!open) return null;
  const isEdit = form.id > 0;
  console.log(form);

  const field = (label: any, key: any, type = "text", opts: any = null) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#94a3b8",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {label}
      </label>
      {opts ? (
        <select
          value={form[key]}
          onChange={(e) => onChange(key, e.target.value)}
          style={inputStyle}
        >
          <option value="">Selecciona…</option>
          {opts.map((o: any) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={form[key]}
          onChange={(e) => onChange(key, e.target.value)}
          style={inputStyle}
          placeholder={label}
        />
      )}
    </div>
  );

  return (
       <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(15,23,42,0.45)",
      backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: "fadeIn 0.2s ease",
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        padding: "36px 40px",
        width: "100%", maxWidth: 520,
        boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
        animation: "slideUp 0.3s ease",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <h2 style={{
              margin: 0, fontSize: 22, fontWeight: 700, color: "#0f172a",
              fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em",
            }}>
              {title}
            </h2>
          </div>
          <button onClick={onClose} style={{
            background: "#f1f5f9", border: "none",
            color: "#94a3b8", borderRadius: 8, width: 36, height: 36,
            cursor: "pointer", fontSize: 16, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {field("Nombre", "firstName")}
          {field("Apellido", "lastName")}
          {field("Fecha de nacimiento", "birthdate", "date")}
          {field("Género", "gender", "text", GENDER_OPTIONS)}
          <div style={{ gridColumn: "1 / -1" }}>{field("Puesto", "position")}</div>
          <div style={{ gridColumn: "1 / -1" }}>{field("Salario", "salary", "number")}</div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 28, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={secondaryBtnStyle}>Cancelar</button>
          <button onClick={onSubmit} disabled={loading} style={primaryBtnStyle}>
            {loading ? "Guardando…" : isEdit ? "Guardar cambios" : "Agregar empleado"}
          </button>
        </div>
      </div>
    </div>
  );
}
