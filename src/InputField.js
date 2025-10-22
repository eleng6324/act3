import React from "react";

function InputField({ label, type, value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label style={{ display: "block", marginBottom: "5px" }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
    </div>
  );
}

export default InputField;
