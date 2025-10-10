import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.scss";
import ROUTES from "./routes/routes";
import store, { AppDispatch, persistor, RootState } from "./redux/store";
import { Provider, useDispatch, useSelector } from "react-redux";
import "./assets/styles/antd.scss";
import { PersistGate } from "redux-persist/integration/react";
import { useEffect } from "react";
import { getTranslations } from "./redux/Slices/dictionarySlice";

const router = createBrowserRouter(ROUTES, {
  future: {
    v7_startTransition: true,
  } as any,
});

function App() {
  const theme = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getTranslations());
  }, [dispatch]);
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
