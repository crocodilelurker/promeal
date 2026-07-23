import { Link, Outlet } from "react-router-dom";

export default function App() {

  return (
    <div>
      <Link to="/">Home</Link> | {" "}
      <Link to="/about">About</Link>
      <Outlet />
    </div>
  );
}
