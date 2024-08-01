import { IntlProvider, FormattedMessage, FormattedNumber } from "react-intl";
import En from "./Languages/En.json";
import He from "./Languages/He.json";
import { useSelector } from "react-redux";

export const Localization = (props) => {
  return (
    <IntlProvider
      onError={(err) => {
        if (err.code === "MISSING_TRANSLATION") {
          // console.warn('Missing translation', err.message);
          return;
        }
        throw err;
      }}
      messages={
        localStorage.getItem("language")
          ? localStorage.getItem("language") === "en"
            ? En
            : He
          : En
      }
      locale="en"
      defaultLocale="en"
    >
      <p>
        <FormattedMessage id={props?.text} values={{ ts: Date.now() }} />
      </p>
    </IntlProvider>
  );
};
