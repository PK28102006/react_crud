import React from "react";

const Home = () => {
  return (
    <div
      style={{
        padding: "60px 24px",
        textAlign: "center",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "6px 14px",
          borderRadius: "999px",
          backgroundColor: "#eff6ff",
          color: "#2563eb",
          fontSize: "0.85rem",
          fontWeight: 600,
          marginBottom: "16px",
        }}
      >
        React Router App
      </span>

      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          margin: "0 0 12px 0",
          color: "#111827",
        }}
      >
        Welcome!
      </h1>
      <p
        style={{
          color: "#6b7280",
          fontSize: "1.05rem",
          margin: "0 auto 40px auto",
          maxWidth: "480px",
        }}
      >
        You can manage users in the Table or test state updates in the Counter.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
          textAlign: "left",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            color: "#111827",
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "1.25rem", fontWeight: 600 }}>
              User Table
            </h2>
            <p style={{ margin: 0, color: "#6b7280", fontSize: "0.95rem" }}>
              View, add, edit, and delete users fetched from the API.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            color: "#111827",
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "1.25rem", fontWeight: 600 }}>
              Counter
            </h2>
            <p style={{ margin: 0, color: "#6b7280", fontSize: "0.95rem" }}>
              Increment, decrement, and reset the counter value.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
