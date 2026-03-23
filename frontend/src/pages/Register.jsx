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
    },
    leftSide: {
      flex: 1,
      backgroundColor: "#C62828",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      padding: "40px",
      backgroundImage:
        "linear-gradient(rgba(198, 40, 40, 0.9), rgba(198, 40, 40, 0.9)), url('https://wallpaperaccess.com/full/1594956.jpg')",
      backgroundSize: "cover",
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
    input: {
      width: "100%",
      padding: "15px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "2px solid #eee",
      fontSize: "16px",
    },
    button: {
      width: "100%",
      padding: "15px",
      backgroundColor: "#002B5B",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "18px",
      marginTop: "20px",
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
      backgroundColor: "rgba(0, 43, 91, 0.8)", // เปลี่ยนเป็นน้ำเงินสำหรับหน้าสมัคร
      color: "white",
      padding: "2px 8px",
      borderRadius: "5px",
      fontSize: "12px",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftSide}>
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          {/* การ์ดที่ 1: โคนัน (ไขคดี) */}
          <div style={{ ...styles.clueCard, transform: "rotate(5deg)" }}>
            <img
              src="https://img1.nanapi.jp/link_article_image/7960/7960_8.jpg"
              alt="Clue 1"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#01 ไขคดี</span>
          </div>

          {/* การ์ดที่ 2: รันและโคนัน (เพื่อนร่วมทาง) */}
          <div
            style={{
              ...styles.clueCard,
              transform: "rotate(-10deg)",
              marginTop: "20px",
            }}
          >
            <img
              src="https://manga.tokyo/wp-content/uploads/2019/01/5c3303d86f7e8.jpg"
              alt="Clue 2"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#02 เพื่อนร่วมทาง</span>
          </div>

          {/* การ์ดที่ 3: โคนันตกใจ (เบาะแสใหม่) */}
          <div
            style={{
              ...styles.clueCard,
              transform: "rotate(10deg)",
              marginTop: "-10px",
            }}
          >
            <img
              src="https://f.image.geki.jp/data/image/news/256000/255018/news_255018_1.jpg"
              alt="Clue 3"
              style={styles.clueImg}
            />
            <span style={styles.clueLabel}>#03 เบาะแสใหม่</span>
          </div>
        </div>

        <h1>"เริ่มบันทึกคดีใหม่"</h1>
        <p>สมัครสมาชิกเพื่อเข้าถึงฐานข้อมูลนักสืบ</p>
      </div>

      <div style={styles.rightSide}>
        <div style={styles.formBox}>
          <div style={{ fontSize: "50px" }}>🕵️‍♂️</div>
          <h2 style={{ color: "#002B5B", fontSize: "32px", fontWeight: "800" }}>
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
                color: "#002B5B",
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
