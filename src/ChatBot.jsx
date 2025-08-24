import React, { useState } from "react";

export default function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Welcome to Agentic Financial Advisory Solution 🤖" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");

    // Mock bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "This is a demo response!" },
      ]);
    }, 500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              backgroundColor:
                msg.sender === "user" ? "#007bff" : "#e5e5e5",
              color: msg.sender === "user" ? "white" : "black",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  chatBox: {
    display: "flex",
    flexDirection: "column",
    width: "400px",
    height: "500px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    overflowY: "auto",
    marginBottom: "10px",
    backgroundColor: "white",
  },
  message: {
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "5px",
    maxWidth: "70%",
  },
  inputContainer: {
    display: "flex",
    width: "400px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px 0 0 10px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "0 10px 10px 0",
    cursor: "pointer",
  },
};