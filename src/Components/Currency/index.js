import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";

export const CurrencyInput = (props) => {
  const currencies = [
    "USD ($)",
    "EUR (€)",
    "GBP (£)",
    "JPY (¥)",
    "CAD ($)",
    "AUD ($)",
    "CHF (Fr)",
    "CNY (¥)",
    "HKD ($)",
    "INR (₹)",
    "SGD ($)",
    "KRW (₩)",
    "BRL (R$)",
    "MXN ($)",
    "RUB (₽)",
    "ZAR (R)",
    "NZD ($)",
    "TRY (₺)",
    "NOK (kr)",
    "SEK (kr)",
    "NIS (IL)",
  ];
  const {t:translate} = useTranslation()

  return (
    <Form.Select
      aria-label="Default select example"
      style={{ fontSize: "12px" }}
      value={props?.currency}
      name="currency"
      onChange={(e) => props?.setCurrency(e.target.name, e.target.value)}
      disabled={props?.disabled}
    >
      <option>{translate("Select Currency")}</option>
      {currencies?.map((data, index) => {
        return <option key={index}>{data}</option>;
      })}
    </Form.Select>
  );
};
