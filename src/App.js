import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import store from "./Redux/store.js";
import RoutesWrapper from "./Routes";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import { ThemeProvider } from "@mui/system";
import { appTheme } from "./styles/theme";

import useWebSocket from 'react-use-websocket';


let persistor = persistStore(store);

function App() {
  useWebSocket(process.env.REACT_APP_WS_URL, {
    onOpen: () => {
      console.log('WebSocket connection established.');
    }
  });

  
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<>Loading...</>}>
        <ThemeProvider theme={appTheme}>
          <RoutesWrapper />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
