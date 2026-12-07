import React, { useState, useEffect } from "react";

const Table = () => {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );
                const data = await response.json();
                setUsers(data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchUsers();
    }, []);

    const handleAdd = () => {
        if (!name.trim() || !username.trim()) return;
        const nextId =
            users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
        setUsers([...users, { id: nextId, name: name.trim(), username: username.trim() }]);
        setTimeout(() => alert("Done"), 1000)

        setTimeout(() => {
            setName("");
            setUsername("");
        }, 12000)

    };

    const handleEdit = (user) => {
        setEditId(user.id);
        setName(user.name);
        setUsername(user.username);
    };

    const handleUpdate = () => {
        if (editId === null || !name.trim() || !username.trim()) return;
        setUsers(
            users.map((u) =>
                u.id === editId
                    ? { ...u, name: name.trim(), username: username.trim() }
                    : u
            )
        );
        setEditId(null);
        setName("");
        setUsername("");
    };

    const handleDelete = (id) => {
        setUsers(users.filter((u) => u.id !== id));
        if (editId === id) {
            setEditId(null);
            setName("");
            setUsername("");
        }
    };

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <div style={{ marginBottom: "20px" }}>
                <div style={{ marginBottom: "8px" }}>
                    <label style={{ marginRight: "8px" }}>name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div style={{ marginBottom: "8px" }}>
                    <label style={{ marginRight: "8px" }}>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <button onClick={handleAdd} style={{ marginRight: "8px" }}>
                        Add
                    </button>
                    <button onClick={handleUpdate} disabled={editId === null}>
                        Update
                    </button>
                </div>
            </div>

            <table
                style={{
                    margin: "0 auto",
                    borderCollapse: "collapse",
                    width: "80%",
                }}
            >
                <thead>
                    <tr>
                        <th style={{ padding: "8px" }}>id</th>
                        <th style={{ padding: "8px" }}>name</th>
                        <th style={{ padding: "8px" }}>userName</th>
                        <th style={{ padding: "8px" }}>action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td style={{ padding: "6px" }}>{user.id}</td>
                            <td style={{ padding: "6px" }}>{user.name}</td>
                            <td style={{ padding: "6px" }}>{user.username}</td>
                            <td style={{ padding: "6px" }}>
                                <button
                                    onClick={() => handleEdit(user)}
                                    style={{ marginRight: "6px" }}
                                >
                                    edit
                                </button>
                                <button onClick={() => handleDelete(user.id)}>
                                    delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
