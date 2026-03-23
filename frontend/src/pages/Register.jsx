import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("รหัสผ่านไม่ตรงกัน! ตรวจสอบอีกครั้งนักสืบ");
      return;
    }
    setIsLoading(true);
    try {
      await api.post("/auth/register", {
        username: form.username,
        password: form.password,
      });
      alert("ลงทะเบียนนักสืบสำเร็จ!");
      navigate("/login");
    } catch (err) {
      alert("ชื่อนี้ถูกใช้ไปแล้ว หรือมีบางอย่างผิดปกติ");
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      fontFamily: "'Kanit', sans-serif",
      backgroundColor: "#1C1C1C",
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
      boxShadow: "0 4px 10px rgba(255,215,0,0.3)",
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
          <div style={styles.clueCard}>#01 ไขคดี</div>
          <div style={styles.clueCard}>#02 เพื่อนร่วมทาง</div>
          <div style={styles.clueCard}>#03 เบาะแสใหม่</div>
        </div>

        <h1
          style={{ fontWeight: "bold", fontSize: "36px", marginBottom: "10px" }}
        >
          "เริ่มบันทึกคดีใหม่"
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.8 }}>
          สมัครสมาชิกเพื่อเข้าถึงฐานข้อมูลนักสืบ
        </p>
      </div>

      <div style={styles.rightSide}>
        <div style={styles.formBox}>
          <div style={{ fontSize: "50px", marginBottom: "10px" }}>🕵️‍♂️</div>
          <h2 style={{ color: "#FFD700", fontSize: "32px", fontWeight: "800" }}>
            REGISTER
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              style={styles.input}
              placeholder="ตั้งชื่อนักสืบ"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="รหัสผ่าน"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="ยืนยันรหัสผ่าน"
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              required
            />
            <button style={styles.button} type="submit">
              {isLoading ? "กำลังส่งข้อมูล..." : "เข้าร่วมกองกำลังนักสืบ"}
            </button>
          </form>

          <p style={{ marginTop: "30px" }}>
            มีบัญชีแล้ว?{" "}
            <Link
              to="/login"
              style={{
                color: "#FFD700",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              เข้าสู่ระบบที่นี่
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
