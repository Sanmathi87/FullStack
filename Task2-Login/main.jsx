import React from "react";
import ReactDOM from "react-dom/client";
import Login from "./Login";

function Main() {
  return (
    <div>
      <Login />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);