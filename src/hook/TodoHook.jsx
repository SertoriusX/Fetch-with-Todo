import { useState, useEffect } from "react";

export const TodoHook = (url) => {
    const [task, setTask] = useState({ name: "", label: "", is_done: false });
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!task.name) return;

        fetch(`${url}/todo/users/${task.name}`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                return res.json();
            })
            .then(json => {
                setData([json]);
            })
            .catch(err => console.error(err));
    }, [url, task.name]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const onSendTask = async (e) => {
        e.preventDefault();

        try {
            await fetch(`${url}/todo/todos/${task.name}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    label: task.label,
                    is_done: false,
                }),
            });

            const updated = await fetch(`${url}/todo/users/${task.name}`)
                .then(r => r.json());
            setData([updated]);

            setTask({ name: "", label: "", is_done: false });

        } catch (error) {
            console.error("Error sending todo:", error);
            alert("Error sending todo: " + error.message);
        }
    };
    const onDelete = async (todo_id) => {
        try {
            const resp = await fetch(`${url}/todo/todos/${todo_id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "accept": "application/json"
                },
            });

            if (!resp.ok) {
                const errorData = await resp.json();
                throw new Error(errorData.message || "Failed to delete todo");
            }

            const updated = await fetch(`${url}/todo/users/${task.name}`).then(r => r.json());
            setData([updated]);

        } catch (error) {
            console.error("Error deleting todo:", error);
            alert("Error deleting todo: " + error.message);
        }
    };
    return { task, onSendTask, handleChange, data, onDelete };
};
