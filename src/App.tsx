import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.scss";
import ROUTES from "./routes/routes";
import store from "./redux/store";
import { Provider } from "react-redux";
import "./assets/styles/antd.scss";

const router = createBrowserRouter(ROUTES, {
  future: {
    v7_startTransition: true, 
  } as any,
});


function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <RouterProvider router={router} />
      </div>
    </Provider>
  );
}

export default App;
