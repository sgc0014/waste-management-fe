import { Localization } from "../Components/Localization";
import axios from "./../axiosConfig";
import ReactDOMServer from "react-dom/server";

export const downloadFileFrom = (baseUrl) => {
  axios
    .get(baseUrl)
    .then((data) => {
      axios.get(data.data.file).then((response) => {
        const type = response.headers["content-type"];
        const blob = new Blob([response.data], {
          type: type,
          encoding: "UTF-8",
        });
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = `${data?.data?.file_name}.csv`;
        link.click();
      });
    })
    .catch((error) => {
      console.log(error);
    });
};

export const getTranslate = (text) => {
  return <Localization text={text} />;
};

export const translate = (val) => {
  let stringData = ReactDOMServer?.renderToString(getTranslate(val));
  stringData = stringData.replace("&amp;", "&");
  let output = "";
  if (stringData) {
    output = stringData?.split("<p>")?.[1]?.split("</p>")?.[0];
  }
  return output;
};

export const dateConversion = (dateStr) => {
  const dateParts = dateStr.split("-");

  const dateObj = new Date(
    dateParts[2],
    parseInt(dateParts[1]) - 1,
    dateParts[0]
  );
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const formattedDate =
    dateObj.getDate() +
    " " +
    monthNames[dateObj.getMonth()] +
    " " +
    dateObj.getFullYear();

  return formattedDate;
};



export const getLanguageBasedAlignmentTable = () => {
  return localStorage.getItem('language') === 'he' ?
    { textAlign: 'right' } : { textAlign: 'unset' }
}