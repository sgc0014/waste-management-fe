import { IntlProvider, FormattedMessage, FormattedNumber } from "react-intl";
import En from './Languages/En.json';
import He from './Languages/He.json';
// Translated messages in French with matching IDs to what you declared


export const Localization = (props) => {
  return (
    <IntlProvider messages={localStorage.getItem("language") ? localStorage.getItem("language")==="en" ? En : He : En} locale="fr" defaultLocale="en">
      <p>
        <FormattedMessage id={props?.text} values={{ ts: Date.now() }} />
      </p>
    </IntlProvider>
  );
};
