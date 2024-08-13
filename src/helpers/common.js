
export const downloadFileFrom = (baseUrl) => {
  const link = document.createElement("a");
  link.href = process.env.REACT_APP_BASE_API_URL + baseUrl;
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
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
  return localStorage.getItem("language") === "he"
    ? { textAlign: "right" }
    : { textAlign: "unset" };
};
