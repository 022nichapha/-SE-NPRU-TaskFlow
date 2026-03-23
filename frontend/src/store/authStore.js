import { create } from "zustand";
import api from "../api/axios"; // มั่นใจว่า path ไปหา axios.js ถูกต้อง

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,

  // ฟังก์ชันสำหรับ Login (เรียกใช้ API)
  login: async (credentials) => {
    try {
      // ยิงไปที่พอร์ต 5000 ตามที่ตั้งค่าใน axios/env
      const response = await api.post("/auth/login", credentials);
      const { user, token } = response.data;

      // เก็บลง LocalStorage และ State
      localStorage.setItem("token", token);
      set({ user, token });

      return response.data;
    } catch (error) {
      throw error; // ส่ง Error กลับไปให้หน้า Login.jsx จัดการ alert
    }
  },

  // ฟังก์ชันสำหรับตั้งค่าข้อมูล (ถ้าได้ข้อมูลมาจาก Register หรือจุดอื่น)
  setLogin: (userData, token) => {
    localStorage.setItem("token", token);
    set({ user: userData, token });
  },

  // ฟังก์ชัน Logout
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
  },
}));
