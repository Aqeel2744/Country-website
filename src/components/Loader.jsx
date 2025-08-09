import { FaSpinner } from "react-icons/fa";

const Loader = () => {
  const loaderStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "200px",
  };

  const spinnerStyle = {
    fontSize: "3rem",
    color: "#007bff",
    animation: "spin 1s linear infinite",
  };

  return (
    <div style={loaderStyle}>
      <FaSpinner style={spinnerStyle} />
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Loader;
