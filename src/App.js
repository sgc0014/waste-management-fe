import "./App.css";

import "bootstrap/dist/css/bootstrap.min.css";
// import { Provider } from "react-redux";
import LayoutContainer from "./Containers/LayoutContainer";

// import configureStore from "./configure-store.js";

// const store = configureStore();

function App(props) {
  return (
    // <Provider store={store}>
    <div className="App">
      <LayoutContainer />
    </div>
    // </Provider>
  );
}

export default App;
