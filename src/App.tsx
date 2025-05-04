import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.scss";
import ROUTES from "./routes/routes";
import store, { persistor } from "./redux/store";
import { Provider } from "react-redux";
import "./assets/styles/antd.scss";
import { PersistGate } from "redux-persist/integration/react";

const router = createBrowserRouter(ROUTES, {
  future: {
    v7_startTransition: true,
  } as any,
});

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className="App">
          <RouterProvider
            router={router}
            future={{ v7_startTransition: true }}
          />
        </div>
      </PersistGate>
    </Provider>
  );
}

export default App;
