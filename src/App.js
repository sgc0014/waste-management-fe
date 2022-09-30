import "./App.css";

import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import LayoutContainer from "./Containers/LayoutContainer";
import store from "./Redux/store.js";

function App(props) {
  return (
    <Provider store={store}>
      <div className="App">
        <LayoutContainer />
      </div>
    </Provider>
  );
}

export default App;
