import { useEffect, useState } from "react";

const useUserFetch = (url) => {
  const [task, setTask] = useState({ name: "" });
  const [data, setData] = useState([])
  useEffect(() => {
    fetch(`${url}/todo/users`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        setData(json.users);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [url]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const onSendTask = async (e) => {
    e.preventDefault();
    try {
      const resp = await fetch(`${url}/todo/users/${task.name}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: task.name }),
      });



      const newUser = await resp.json();

      setData((prev) => [...prev, newUser]);

      setTask({ name: "" });
    } catch (error) {
      console.error("Error sending user:", error);
      alert("Error sending user: " + error.message);
    }
  };





  const onDelete = async (task) => {
    try {
      const resp = await fetch(`${url}/todo/users/${task.name}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!resp.ok) {
        const errorData = await resp.json();
        throw new Error(errorData.message || "Failed to delete user");
      }
      const updated = await fetch(`${url}/todo/users`).then(r => r.json());
      setData(updated.users);

    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Error deleting user: " + error.message);
    }
  };


  return { task, handleChange, onSendTask, data, onDelete };
};

export default useUserFetch;
