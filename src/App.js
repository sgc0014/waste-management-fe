import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import store from "./Redux/store.js";
import RoutesWrapper from "./Routes";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";


let persistor = persistStore(store);

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<>Loading...</>}>
          <RoutesWrapper />
      </PersistGate>
    </Provider>
  );
}

export default App;
