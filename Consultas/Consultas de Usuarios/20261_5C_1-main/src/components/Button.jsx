const buttonPrimaryStyle = {
  backgroundColor: "#3b82f6",
  color: "#ffffff",
  margin: "10px",
  borderRadius: "6px",
  border: "none",
  height: "32px",
  minWidth: "60px",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

const buttonSecondaryStyle = {
  backgroundColor: "#e5e7eb",
  color: "#333",
  margin: "10px",
  borderRadius: "6px",
  border: "none",
  height: "32px",
  minWidth: "60px",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

function Button({
  type,
  text = "No text provided",
  action = () => alert("Function not provided"),
}) {
  const style =
    type === "primary"
      ? buttonPrimaryStyle
      : buttonSecondaryStyle;

  return (
    <button
      style={style}
      onClick={action}
      onMouseOver={(e) => {
        if (type === "primary") {
          e.target.style.backgroundColor = "#2563eb";
        } else {
          e.target.style.backgroundColor = "#d1d5db";
        }
      }}
      onMouseOut={(e) => {
        if (type === "primary") {
          e.target.style.backgroundColor = "#3b82f6";
        } else {
          e.target.style.backgroundColor = "#e5e7eb";
        }
      }}
    >
      {text}
    </button>
  );
}

export default Button;