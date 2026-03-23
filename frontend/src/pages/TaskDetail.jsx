import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    api.get(`/tasks/${id}`).then((res) => setTask(res.data));
  }, [id]);

  if (!task) return "Loading...";

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>
      <h2>Task Detail</h2>
      <p>Title: {task.title}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
    </div>
  );
}
