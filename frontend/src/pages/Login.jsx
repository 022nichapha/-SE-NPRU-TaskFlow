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
      backgroundColor: "#f0f2f5",
      fontFamily: "'Kanit', sans-serif",
    },
    leftSide: {
      flex: 1,
      backgroundColor: "#002B5B",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      padding: "40px",
      backgroundImage:
        "linear-gradient(rgba(0, 43, 91, 0.9), rgba(0, 43, 91, 0.9)), url('https://img.pickywallpapers.com/ipad/detective-conan-edogawa.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    rightSide: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#FFFFFF",
    },
    formBox: {
      width: "100%",
      maxWidth: "400px",
      padding: "40px",
      textAlign: "center",
    },
    title: {
      color: "#002B5B",
      fontSize: "32px",
      fontWeight: "800",
      marginBottom: "10px",
    },
    input: {
      width: "100%",
      padding: "15px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "2px solid #eee",
      fontSize: "16px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "15px",
      backgroundColor: "#C62828",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "18px",
      marginTop: "20px",
      boxShadow: "0 4px 10px rgba(198, 40, 40, 0.3)",
    },
    // สไตล์สำหรับการ์ดเบาะแส
    clueCard: {
      width: "180px",
      height: "180px",
      backgroundColor: "#fff",
      borderRadius: "10px",
      padding: "10px",
      boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
      position: "relative",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
      border: "3px solid #fff",
    },
    clueImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "5px",
    },
    clueLabel: {
      position: "absolute",
      bottom: "10px",
      left: "10px",
      backgroundColor: "rgba(198, 40, 40, 0.8)",
      color: "white",
      padding: "2px 8px",
      borderRadius: "5px",
      fontSize: "12px",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      {/* ฝั่งซ้าย: กระดานรวบรวมเบาะแส */}
      <div style={styles.leftSide}>
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          {/* การ์ดที่ 1: โคนัน */}
          <div style={{ ...styles.clueCard, transform: "rotate(-10deg)" }}>
            <img
              src="https://a1cf74336522e87f135f-2f21ace9a6cf0052456644b80fa06d4f.ssl.cf2.rackcdn.com/images/characters/p-detective-conan-edogawa-conan.jpg"
              alt="Clue 1"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#01 นักสืบ</span>
          </div>

          {/* การ์ดที่ 2: รัน */}
          <div
            style={{
              ...styles.clueCard,
              transform: "rotate(5deg)",
              marginTop: "20px",
            }}
          >
            <img
              src="https://pbs.twimg.com/profile_images/1336306566063935488/Fh_Yp09U_400x400.jpg"
              alt="Clue 2"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#02 เพื่อนร่วมทาง</span>
          </div>

          {/* การ์ดที่ 3: ชายชุดดำ */}
          <div
            style={{
              ...styles.clueCard,
              transform: "rotate(-5deg)",
              marginTop: "-10px",
            }}
          >
            <img
              src="https://img-fotki.yandex.ru/get/9162/165217433.9/0_ba01c_b59b5816_orig.jpg"
              alt="Clue 3"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#03 เป้าหมาย</span>
          </div>
        </div>

        <h1>"รวบรวมเบาะแสงานของคุณ"</h1>
        <p>ไขคดีงานของคุณให้สำเร็จด้วย TaskFlow</p>
      </div>

      {/* ฝั่งขวา: ฟอร์ม Login */}
      <div style={styles.rightSide}>
        <div style={styles.formBox}>
          <div style={{ fontSize: "50px" }}>👓</div>
          <h2 style={styles.title}>DETECTIVE LOGIN</h2>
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
              {isLoading ? "กำลังตรวจสอบเบาะแส..." : "ถอดรหัสเข้าสู่ระบบ"}
            </button>
          </form>
          <p style={{ marginTop: "30px" }}>
            ยังไม่ได้ลงทะเบียนนักสืบ?{" "}
            <Link
              to="/register"
              style={{
                color: "#C62828",
                fontWeight: "bold",
                textDecoration: "none",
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
