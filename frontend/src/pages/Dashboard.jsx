import { useEffect, useState } from "react";
import { useTaskStore } from "../store/taskStore";
import { useAuthStore } from "../store/authStore";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { tasks, fetchTasks, addTask, deleteTask, loading } = useTaskStore();
  const { user, logout } = useAuthStore();
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = () => {
    if (!title.trim()) return; // กันการส่งค่าว่าง
    addTask({ title });
    setTitle("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  const styles = {
    wrapper: {
      minHeight: "100vh",
      backgroundColor: "#FEF9EF",
      padding: "20px",
      fontFamily: "'Kanit', sans-serif",
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      padding: "15px 30px",
      borderRadius: "20px",
      boxShadow: "0 4px 20px rgba(255, 140, 66, 0.1)",
      marginBottom: "30px",
      maxWidth: "1000px",
      margin: "0 auto 30px auto",
    },
    addTaskBox: {
      display: "flex",
      gap: "12px",
      marginBottom: "30px",
      backgroundColor: "white",
      padding: "10px",
      borderRadius: "15px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
    },
    input: {
      flex: 1,
      padding: "14px",
      borderRadius: "12px",
      border: "1px solid #F1F1F1",
      outline: "none",
      fontSize: "16px",
      backgroundColor: "#F9F9F9",
    },
    addBtn: {
      padding: "0 25px",
      backgroundColor: "#FF8C42",
      color: "white",
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "16px",
      transition: "0.2s",
    },
    taskCard: {
      backgroundColor: "#FFFFFF",
      padding: "20px",
      borderRadius: "18px",
      marginBottom: "15px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
      borderLeft: "6px solid #FF8C42",
      transition: "transform 0.2s ease",
    },
    delBtn: {
      backgroundColor: "#FFF1F0",
      color: "#F5222D",
      border: "1px solid #FFA39E",
      padding: "8px 16px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "500",
      transition: "0.2s",
    },
    emptyState: {
      textAlign: "center",
      padding: "50px",
      color: "#999",
      backgroundColor: "white",
      borderRadius: "20px",
      border: "2px dashed #EEE",
    },
  };

  return (
    <div style={styles.wrapper}>
      <nav style={styles.navbar}>
        <h3 style={{ color: "#FF8C42", margin: 0, fontSize: "24px" }}>
          🍊 TaskFlow
        </h3>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <span style={{ color: "#555" }}>
            สวัสดี, <b>{user?.username || "Guest"}</b>
          </span>
          <button
            onClick={logout}
            style={{
              padding: "8px 15px",
              borderRadius: "10px",
              border: "1px solid #DDD",
              background: "white",
              color: "#666",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={styles.addTaskBox}>
          <input
            style={styles.input}
            placeholder="พิมพ์งานที่ต้องทำแล้วกด Add หรือ Enter..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            style={styles.addBtn}
            onClick={handleAdd}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#E67E3A")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#FF8C42")}
          >
            Add Task
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p style={{ color: "#FF8C42" }}>กำลังโหลดข้อมูล...</p>
          </div>
        ) : (
          <div>
            {tasks.length > 0 ? (
              tasks.map((t) => (
                <div
                  key={t._id}
                  style={styles.taskCard}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "translateX(5px)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "translateX(0)")
                  }
                >
                  <div style={{ flex: 1 }}>
                    <Link
                      to={`/task/${t._id}`}
                      style={{
                        textDecoration: "none",
                        color: "#333",
                        fontWeight: "600",
                        fontSize: "18px",
                        display: "block",
                      }}
                    >
                      {t.title}
                    </Link>
                    <div
                      style={{ display: "flex", gap: "10px", marginTop: "8px" }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          backgroundColor:
                            t.status === "Completed" ? "#E6FFFB" : "#FFF7E6",
                          color:
                            t.status === "Completed" ? "#13C2C2" : "#FA8C16",
                          padding: "2px 10px",
                          borderRadius: "20px",
                          border: `1px solid ${t.status === "Completed" ? "#B5F5EC" : "#FFE7BA"}`,
                        }}
                      >
                        {t.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (window.confirm("ลบงานนี้ใช่ไหม?")) deleteTask(t._id);
                    }}
                    style={styles.delBtn}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "#F5222D11")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "#FFF1F0")
                    }
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <div style={styles.emptyState}>
                <p style={{ fontSize: "18px", margin: 0 }}>
                  ไม่มีงานค้างอยู่เลย 🎉
                </p>
                <small>เริ่มเพิ่มงานใหม่ได้ที่ช่องด้านบน</small>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
