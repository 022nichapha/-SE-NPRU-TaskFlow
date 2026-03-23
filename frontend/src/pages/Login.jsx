import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(form);
      navigate("/dashboard");
    } catch (error) {
      alert("รหัสผ่านไม่ถูกต้อง! หรือว่าคุณคือชายชุดดำ?");
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      backgroundColor: "#1C1C1C", // โทนมืดเหมือนสำนักงานนักสืบ
      fontFamily: "'Kanit', sans-serif",
      color: "#EEE",
    },
    leftSide: {
      flex: 1,
      backgroundColor: "#2B2B2B",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
      boxShadow: "inset 0 0 50px rgba(0,0,0,0.7)",
    },
    rightSide: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#333",
    },
    formBox: {
      width: "100%",
      maxWidth: "400px",
      padding: "40px",
      textAlign: "center",
      backgroundColor: "#1E1E1E",
      borderRadius: "10px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
    },
    title: {
      color: "#FFD700",
      fontSize: "32px",
      fontWeight: "800",
      marginBottom: "10px",
    },
    input: {
      width: "100%",
      padding: "15px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "2px solid #555",
      backgroundColor: "#2B2B2B",
      color: "#EEE",
      fontSize: "16px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "15px",
      backgroundColor: "#FFD700",
      color: "#1C1C1C",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "18px",
      marginTop: "20px",
      boxShadow: "0 4px 10px rgba(255, 215, 0, 0.3)",
    },
    clueCard: {
      width: "120px",
      height: "120px",
      backgroundColor: "#444",
      borderRadius: "10px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontWeight: "bold",
      fontSize: "14px",
      color: "#FFD700",
      margin: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
      textAlign: "center",
      padding: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftSide}>
        <div style={{ display: "flex", gap: "15px", marginBottom: "40px" }}>
          <div style={styles.clueCard}>#01 การสังเกต</div>
          <div style={styles.clueCard}>#02 บันทึกเบาะแส</div>
          <div style={styles.clueCard}>#03 รวบรวมหลักฐาน</div>
        </div>

        <h1
          style={{ fontWeight: "bold", fontSize: "36px", marginBottom: "10px" }}
        >
          "รวบรวมเบาะแสงานของคุณ"
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.8 }}>
          ไขคดีงานของคุณให้สำเร็จด้วย{" "}
          <span style={{ fontWeight: "bold", color: "#FFD700" }}>TaskFlow</span>
        </p>
      </div>

      <div style={styles.rightSide}>
        <div style={styles.formBox}>
          <div style={{ fontSize: "60px", marginBottom: "10px" }}>🕵️‍♂️</div>
          <h2 style={styles.title}>DETECTIVE LOGIN</h2>
          <p style={{ color: "#CCC", marginBottom: "30px" }}>
            "ความจริงมีเพียงหนึ่งเดียวเท่านั้น"
          </p>

          <form onSubmit={handleLogin}>
            <input
              style={styles.input}
              placeholder="Username นักสืบ"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="รหัสผ่านลับ"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button style={styles.button} type="submit" disabled={isLoading}>
              {isLoading ? "กำลังตรวจสอบหลักฐาน..." : "ถอดรหัสเข้าสู่ระบบ"}
            </button>
          </form>

          <p style={{ marginTop: "35px", fontSize: "15px" }}>
            ยังไม่ได้ลงทะเบียนนักสืบ?{" "}
            <Link
              to="/register"
              style={{
                color: "#FFD700",
                fontWeight: "bold",
                textDecoration: "none",
                borderBottom: "2px solid #FFD700",
                paddingBottom: "2px",
              }}
            >
              สมัครสมาชิก
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
