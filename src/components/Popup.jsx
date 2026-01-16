import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Popup({ data, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(4px)",
          zIndex: 1000
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "24px",
            maxWidth: "400px",
            width: "90%",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 style={{ 
            fontSize: "24px", 
            fontWeight: "bold", 
            marginBottom: "12px",
            color: "#1f2937"
          }}>
            {data.title}
          </h2>
          <ul style={{ 
            listStyle: "disc",
            paddingLeft: "20px",
            color: "#374151",
            lineHeight: "1.8"
          }}>
            {data.details.map((item, i) => (
    <li key={i} style={{ marginBottom: "10px" }}>
      {typeof item === "string" ? (
        item
      ) : (
        <div>
          <strong style={{ display: "block", color: "#111827" }}>
            {item.heading}
          </strong>
          <span style={{ opacity: 0.85 }}>
            {item.description}
          </span>
        </div>
      )}
    </li>
  ))}
          </ul>
          <button
            style={{
              marginTop: "16px",
              padding: "8px 16px",
              backgroundColor: "#3b82f6",
              color: "white",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "500"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#2563eb"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#3b82f6"}
            onClick={onClose}
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
