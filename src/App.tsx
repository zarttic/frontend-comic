import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { AuthInitializer } from "./components/AuthInitializer";
import "./index.css";

function App() {
  return (
    <AuthInitializer>
      <RouterProvider router={router} />
    </AuthInitializer>
  );
}

export default App;
