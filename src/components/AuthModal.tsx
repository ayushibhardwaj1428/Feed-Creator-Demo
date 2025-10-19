import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

type Props = { open: boolean; mode: "signin" | "signup"; onClose: () => void };

const AuthModal: React.FC<Props> = ({ open, mode, onClose }) => {
  const { signIn, signUp } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (mode === "signin") await signIn(form.email, form.password);
      else await signUp(form.name, form.email, form.password);
      onClose();
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="panel modal anim-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="auth-card">
          <div style={{ textAlign: "center" }}>
            <div
              className="chip"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <span>🔐</span>{" "}
              <span>{mode === "signin" ? "Sign in" : "Sign up"}</span>
            </div>
          </div>
          <h2 className="auth-title">
            {mode === "signin" ? "Sign in to continue" : "Create your account"}
          </h2>
          <p className="auth-sub">Access all features on this app</p>

          <form
            onSubmit={submit}
            className="anim-cardIn"
            style={{ display: "grid", gap: 12 }}
          >
            {mode === "signup" && (
              <div>
                <label>Name</label>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            )}
            <div>
              <label>Email</label>
              <input
                className="input"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label>Password</label>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            {error && <p style={{ color: "crimson", fontSize: 13 }}>{error}</p>}
            <button
              className="btn btn--primary"
              disabled={loading}
              type="submit"
            >
              {loading
                ? "Please wait…"
                : mode === "signin"
                ? "Sign In"
                : "Create Account"}
            </button>
            <p className="muted" style={{ fontSize: 12 }}>
              Demo: demo@example.com / password123 · test@user.com / testpass
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
