import { useState, useEffect, useCallback, useContext } from "react";
import { ConfirmDialog } from "components/ConfirmDialog.tsx";
import { AppManagerContext } from "providers";
import { Modal } from "components/Modal";
import { Toast } from "components/Toast";
import { Employee } from "@shared/interfaces/Employee";

const EMPTY_FORM = {
  id: 0,
  firstName: "",
  lastName: "",
  birthdate: "",
  position: "",
  salary: 0,
  gender: "",
};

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

const primaryBtnStyle: any = {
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

const App = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [toasts, setToasts] = useState<any>([]);
  const [search, setSearch] = useState("");

  const { employeeManager } = useContext(AppManagerContext);

  const addToast = useCallback((message: string, type = "success") => {
    const id = Date.now();
    setToasts((prev: any) => [...prev, { id, message, type }]);
    setTimeout(
      () => setToasts((prev: any) => prev.filter((t: Employee) => t.id !== id)),
      3500,
    );
  }, []);

  const fetchEmployees = useCallback(async () => {
    setTableLoading(true);
    try {
      const data = await employeeManager.getAll();
      setEmployees(Array.isArray(data) ? data : []);
    } catch {
      addToast("No se pudo obtener los empleados", "error");
    } finally {
      setTableLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = async (id: number) => {
    try {
      const emp = await employeeManager.getById(id);
      if (emp.gender == "M") emp.gender = "Masculino";
      if (emp.gender == "F") emp.gender = "Femenino";
      setForm({
        id: emp.id,
        firstName: emp.firstName,
        lastName: emp.lastName,
        birthdate: emp.birthdate,
        position: emp.position,
        salary: emp.salary,
        gender: emp.gender,
      });
      setModalOpen(true);
    } catch {
      addToast("No se pudo obtener la información del empleado", "error");
    }
  };

  const handleChange = (key: any, value: any) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.position ||
      !form.gender ||
      !form.birthdate ||
      !form.salary
    ) {
      addToast("Por favor completa todos los campos", "error");
      return;
    }

    if (form.gender == "Masculino") form.gender = "M";
    if (form.gender == "Femenino") form.gender = "F";

    setLoading(true);
    try {
      const payload = { ...form, salary: form.salary, id: form.id || 0 };
      if (form.id > 0) {
        await employeeManager.update(payload);
        addToast("Empleado editado exitosamente ✓");
      } else {
        await employeeManager.create(payload);
        addToast("Empleado agregado exitosamente ✓");
      }
      setModalOpen(false);
      fetchEmployees();
    } catch {
      addToast("La operación falló", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await employeeManager.delete(deleteTarget!.id);
      addToast("Empleado borrado correctamente ✓");
      setDeleteTarget(null);
      fetchEmployees();
    } catch {
      addToast("El borrado falló", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const filtered = employees.filter((e) => {
    const q = search.toLowerCase();
    return (
      e.firstName?.toLowerCase().includes(q) ||
      e.lastName?.toLowerCase().includes(q) ||
      e.position?.toLowerCase().includes(q)
    );
  });

  const formatDate = (d: string) => {
    if (!d) return "—";
    return String(d).split("T")[0];
  };

  const formatSalary = (s: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(s);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f1f5f9; }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(30px) } to { opacity: 1; transform: translateX(0) } }
        @keyframes spin { to { transform: rotate(360deg) } }
        tbody tr:hover td { background: #f8faff !important; }
        input:focus, select:focus { border-color: #2563eb !important; box-shadow: 0 0 0 3px rgba(37,99,235,0.1) !important; }
        button:hover { opacity: 0.88; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
      `}</style>

      <Toast toasts={toasts} />

      <div
        style={{
          minHeight: "100vh",
          background: "#f1f5f9",
          fontFamily: "'DM Sans', sans-serif",
          color: "#1e293b",
        }}
      >
        {/* Header */}
        <div
          style={{
            borderBottom: "1px solid #e2e8f0",
            background: "#ffffff",
            position: "sticky",
            top: 0,
            zIndex: 50,
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "16px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: "#0f172a",
                    fontFamily: "'DM Serif Display', serif",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Mantenimiento empleados
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#94a3b8",
                fontWeight: 500,
                background: "#f1f5f9",
                padding: "5px 14px",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
              }}
            >
              {employees.length}{" "}
              {employees.length === 1 ? "empleado" : "empleados"}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 32px" }}>
          {/* Toolbar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ position: "relative", maxWidth: 320, width: "100%" }}>
              {/* <span
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#94a3b8",
                  fontSize: 15,
                }}
              >
                🔍
              </span> */}
              <input
                type="text"
                placeholder="Buscar por nombre o puesto…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ ...inputStyle, paddingLeft: 36 }}
              />
            </div>
            <button
              onClick={openAdd}
              style={{
                ...primaryBtnStyle,
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 22px",
                fontSize: 14,
              }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Agregar
              empleado
            </button>
          </div>

          {/* Table Card */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1.5px solid #e2e8f0" }}>
                    {[
                      "#",
                      "Nombre",
                      "Puesto",
                      "Fecha de nacimiento",
                      "Género",
                      "Salario",
                      "Acciones",
                    ].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "13px 18px",
                          textAlign: "center",
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#94a3b8",
                          whiteSpace: "nowrap",
                          background: "#f8fafc",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableLoading ? (
                    <tr>
                      <td
                        colSpan={7}
                        style={{
                          textAlign: "center",
                          padding: "60px 0",
                          color: "#94a3b8",
                        }}
                      >
                        <div
                          style={{
                            display: "inline-block",
                            width: 28,
                            height: 28,
                            border: "3px solid #dbeafe",
                            borderTopColor: "#2563eb",
                            borderRadius: "50%",
                            animation: "spin 0.8s linear infinite",
                          }}
                        />
                        <div style={{ marginTop: 12, fontSize: 13 }}>
                          Cargando empleados…
                        </div>
                      </td>
                    </tr>
                  ) : filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        style={{
                          textAlign: "center",
                          padding: "60px 0",
                          color: "#94a3b8",
                          fontSize: 14,
                        }}
                      >
                        {search
                          ? "No se encontraron resultados en la búsqueda."
                          : "No se han agregado empleados."}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((emp, idx) => (
                      <tr
                        key={emp.id}
                        style={{
                          borderBottom: "1px solid #f1f5f9",
                          transition: "background 0.15s",
                        }}
                      >
                        <td
                          style={{
                            padding: "14px 18px",
                            fontSize: 12,
                            color: "#cbd5e1",
                            fontWeight: 600,
                          }}
                        >
                          {idx + 1}
                        </td>
                        <td style={{ padding: "14px 18px" }}>
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: 14,
                              color: "#0f172a",
                            }}
                          >
                            {emp.firstName} {emp.lastName}
                          </div>
                        </td>
                        <td style={{ padding: "14px 18px" }}>
                          <span
                            style={{
                              background: "#eff6ff",
                              color: "#2563eb",
                              borderRadius: 6,
                              padding: "3px 10px",
                              fontSize: 12,
                              fontWeight: 600,
                              border: "1px solid #dbeafe",
                            }}
                          >
                            {emp.position}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "14px 18px",
                            fontSize: 13,
                            color: "#64748b",
                          }}
                        >
                          {formatDate(emp.birthdate)}
                        </td>
                        <td
                          style={{
                            padding: "14px 18px",
                            fontSize: 13,
                            color: "#64748b",
                          }}
                        >
                          {emp.gender}
                        </td>
                        <td
                          style={{
                            padding: "14px 18px",
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#0f172a",
                          }}
                        >
                          {formatSalary(emp.salary)}
                        </td>
                        <td
                          style={{ padding: "14px 18px", textAlign: "center" }}
                        >
                          <div
                            style={{
                              display: "flex",
                              gap: 8,
                              justifyContent: "center",
                            }}
                          >
                            <button
                              onClick={() => openEdit(emp.id)}
                              style={{
                                background: "#eff6ff",
                                color: "#2563eb",
                                border: "1px solid #bfdbfe",
                                borderRadius: 7,
                                padding: "6px 14px",
                                fontSize: 12,
                                fontWeight: 600,
                                cursor: "pointer",
                                fontFamily: "'DM Sans', sans-serif",
                                transition: "all 0.2s",
                              }}
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => setDeleteTarget(emp)}
                              style={{
                                background: "#fff1f2",
                                color: "#dc2626",
                                border: "1px solid #fecaca",
                                borderRadius: 7,
                                padding: "6px 14px",
                                fontSize: 12,
                                fontWeight: 600,
                                cursor: "pointer",
                                fontFamily: "'DM Sans', sans-serif",
                                transition: "all 0.2s",
                              }}
                            >
                              Borrar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {!tableLoading && filtered.length > 0 && (
            <div
              style={{
                marginTop: 14,
                fontSize: 12,
                color: "#94a3b8",
                textAlign: "right",
              }}
            >
              Mostrando {filtered.length} de {employees.length} registros
            </div>
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        title={form.id > 0 ? "Editar empleado" : "Agregar empleado"}
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onClose={() => setModalOpen(false)}
        loading={loading}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        employee={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
      />
    </>
  );
};

export default App;
