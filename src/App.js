import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import store from "./Redux/store.js";
import RoutesWrapper from "./Routes";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import { ThemeProvider } from "@mui/system";
import { appTheme } from "./styles/theme";
import CssBaseline from '@mui/material/CssBaseline';

import useWebSocket from 'react-use-websocket';

import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'


let persistor = persistStore(store);

function App() {
  useWebSocket(process.env.REACT_APP_WS_URL, {
    onOpen: () => {
      console.log('WebSocket connection established.');
    }
  });


  return (
    <DndProvider backend={HTML5Backend}>

      <Provider store={store}>
        <PersistGate persistor={persistor} loading={<>Loading...</>}>
          <ThemeProvider theme={appTheme} dir={localStorage.getItem("language") === 'he' ? 'rtl' : 'ltr'}>
            <CssBaseline />
            <RoutesWrapper />
          </ThemeProvider>
        </PersistGate>
      </Provider>
    </DndProvider>

  );
}

export default App;
