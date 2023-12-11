import Box from "@mui/material/Box";
import { Avatar } from "@mui/material";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { isArray, isEmpty } from "lodash";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import useWebSocket from "react-use-websocket";
import axios3 from "../../../../axiosConfig3";
import ImageIcon from "@mui/icons-material/Image";

import {
  Circle,
  GoogleMap,
  InfoWindow,
  InfoWindowF,
  Marker,
  MarkerClusterer,
  Polygon,
  Polyline,
  useJsApiLoader,
} from "@react-google-maps/api";

import axios1 from "../../../../axiosConfig1";
import "../custom.css";

// import Test from '../../../../assets/images/Marker.png';
import { translate } from "@/helpers/common";
import { CircularProgress } from "@mui/material";
import { orderBy } from "lodash";
import moment from "moment";
import momentTz from "moment-timezone";
import { toast } from "react-toastify";
import {
  filterDestinationStart,
  filterStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import {
  executeWorkplanSuccess,
  saveWorkplanSuccess,
} from "../../../../Redux/Action/workplanAction";
import alarmSvg from "../../../../assets/images/alarm.svg";
import deleteDriver from "../../../../assets/images/deleteDriver.svg";
import thermostat from "../../../../assets/images/thermostat.svg";
import Header from "./Header";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};
const containerStyle = {
  width: "100%",
  height: "80vh",
};

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 300,
  fontSize: "12px",
  lineHeight: "20px",
  color: "#7E8299",
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#CECCDB",
  fontSize: "14px",
}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#707070",
  fontSize: "11px",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#363636",
  fontSize: "12px",
  fontWeight: 500,
}));
const Content = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "12px",
  lineHeight: "20px",
  color: "#3F4254",
  fontWeight: 300,
}));

const controller = new AbortController();
const CustomMarker = (props) => {
  const { selectLiftStatusOptions } = useSelector(
    (state) => state?.filterReducer
  );
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const {
    lat,
    lng,
    id,
    selectedMarker,
    setSelectedMarker,
    clusterer,
    mark,
    num,
    isLast,
    visible = true,
  } = props;

  const [loading, setLoading] = React.useState(false);

  const handleMouseOver = (e) => {
    setShowInfoWindow(id);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  React.useEffect(() => {
    if (!finalData && (showInfoWindow || selectedMarker === id)) {
      setLoading(true);
      fetchMarkerData(id);
    }
  }, [showInfoWindow, selectedMarker]);

  const formatPopupData = (data) => {
    if (data) {
      return {
        lat: data?.lat,
        lng: data?.lng,
        plate_id: data?.PLATE_ID,
        datetime: data?.EVENT_START,
        position: data?.POSITION_OPEN
          ? "Open"
          : data?.POSITION_CLOSE
          ? "Close"
          : "",
        size: data?.SIZE_240_360
          ? "240/360"
          : data?.SIZE_770_1100
          ? "770/1100"
          : "",
        color: data?.COLOR_BLUE
          ? "BLUE"
          : data?.COLOR_GREEN
          ? "GREEN"
          : data?.COLOR_ORANGE
          ? "ORANGE"
          : data?.COLOR_UNKNOWN
          ? "UNKNOWN"
          : "",
        capacity: data?.CAPACITY_0
          ? "0%"
          : data?.CAPACITY_50
          ? "50%"
          : data?.CAPACITY_100
          ? "100%"
          : "",
        binCount: data?.BIN_UNIQUE,

        img_url: data?.PREVIEW_PIC_URL,
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : "BEGIN";
      const { data } = await axios1.get(`/api/preview_bin/${id}`, {
        params: { preview_bin_lift_status: liftStatus },
      });
      setLoading(false);
      if (!isEmpty(data)) {
        setFinalData(formatPopupData(data[0]));
      }
    } catch (error) {
      setLoading(false);

      console.log(error);
    }
  };
  const color =
    mark?.FULL_ALARM === 1
      ? "#EF0C1A"
      : mark?.ACTUAL_VOLUME <= mark?.EMPTY_ALARM_THRESHOLD
      ? "#41C76D"
      : "#FFC530";
  const svg = `
      <svg width="50" height="50" viewBox="0 0 60 81" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M30.0336 80.2488C29.0354 80.2488 28.124 79.8148 27.473 79.0336C21.0496 71.0043 0 43.7918 0 29.9902C0 13.4544 13.4544 0 29.9902 0C46.5261 0 59.9804 13.4544 59.9804 29.9902C59.9804 43.8352 38.9743 71.0477 32.5075 79.0336C31.9433 79.8148 31.0318 80.2488 30.0336 80.2488ZM30.0336 6.72718C17.2303 6.72718 6.81398 17.1435 6.81398 29.9468C6.81398 42.7502 17.2303 53.1664 30.0336 53.1664C42.837 53.1664 53.2533 42.7502 53.2533 29.9468C53.2533 17.1435 42.837 6.72718 30.0336 6.72718Z" fill="url(#paint0_linear_1097_10904)"/>
    <path d="M30.0331 49.7811C19.096 49.7811 10.2422 40.8839 10.2422 29.9902C10.2422 19.0965 19.1394 10.1992 30.0331 10.1992C40.9702 10.1992 49.8241 19.0965 49.8241 29.9902C49.8241 40.8839 40.9268 49.7811 30.0331 49.7811Z" fill="url(#paint1_linear_1097_10904)"/>
    <path d="M30.0319 0.477051C13.7565 0.477051 0.5625 13.671 0.5625 29.9465C0.5625 43.531 21.1347 70.2662 27.9052 78.686C28.9903 80.0314 31.0735 80.0314 32.1586 78.686C38.9291 70.2662 59.5013 43.5744 59.5013 29.9465C59.5013 13.671 46.3073 0.477051 30.0319 0.477051ZM30.0319 53.7303C16.9247 53.7303 6.29146 43.097 6.29146 29.9899C6.29146 16.8827 16.9247 6.24941 30.0319 6.24941C43.1391 6.24941 53.7724 16.8827 53.7724 29.9899C53.7724 43.097 43.1391 53.7303 30.0319 53.7303Z" fill="#41C76D"/>
    <path d="M30.0318 49.2165C40.6744 49.2165 49.302 40.589 49.302 29.9464C49.302 19.3038 40.6744 10.6763 30.0318 10.6763C19.3892 10.6763 10.7617 19.3038 10.7617 29.9464C10.7617 40.589 19.3892 49.2165 30.0318 49.2165Z" fill="white"/>
    
    <text x="17" y="32" fill="#181C32" font-size="19" font-weight="600" alignment-baseline="middle">${num}</text>
    
    <defs>
    <linearGradient id="paint0_linear_1097_10904" x1="14.139" y1="-7.81286" x2="51.6603" y2="79.4963" gradientUnits="userSpaceOnUse">
    <stop stop-color="white"/>
    <stop offset="1" stop-color="#517536"/>
    </linearGradient>
    <linearGradient id="paint1_linear_1097_10904" x1="13.8377" y1="-7.68381" x2="51.359" y2="79.6254" gradientUnits="userSpaceOnUse">
    <stop stop-color="white"/>
    <stop offset="1" stop-color="#517536"/>
    </linearGradient>
    </defs>
    </svg>
    
      `;
  const flagSVG = `
      <svg width="26" height="26" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.14845 3.11084C3.00325 3.11084 2.02558 3.51675 1.21524 4.32608C0.405344 5.13642 0 6.1142 0 7.25929C0 8.01538 0.188994 8.70688 0.567323 9.33323C0.945083 9.9598 1.44759 10.4566 2.07394 10.8241V51.8522C2.07394 52.1548 2.17099 52.4034 2.36566 52.5976C2.55999 52.7922 2.80824 52.8889 3.11108 52.8889H5.18502C5.48764 52.8889 5.73622 52.7921 5.93044 52.5976C6.12488 52.4034 6.22193 52.1548 6.22193 51.8522V10.8241C6.84851 10.4566 7.35079 9.9598 7.72878 9.33323C8.10699 8.70688 8.29587 8.01504 8.29587 7.25929C8.29587 6.11454 7.89098 5.13688 7.0812 4.32608C6.27097 3.51641 5.29319 3.11084 4.14845 3.11084Z" fill="black"/>
      <path d="M54.9969 7.55068C54.3268 7.16203 53.6575 7.14069 52.9866 7.48621C52.7929 7.59461 52.4576 7.77793 51.9825 8.03719C47.9209 10.4569 44.5725 11.6669 41.9364 11.6669C40.8344 11.6669 39.8725 11.4616 39.0518 11.0512C36.6326 9.86299 34.3745 8.9338 32.2788 8.26387C30.1831 7.59461 27.9254 7.25953 25.5058 7.25953C23.9287 7.25953 22.2541 7.46487 20.4827 7.87543C18.7111 8.28577 17.0634 8.82052 15.5403 9.4791C14.0173 10.1381 12.7854 10.6998 11.846 11.1644C10.9056 11.629 10.0576 12.0877 9.30178 12.5416C8.63196 12.9736 8.29688 13.5677 8.29688 14.324V38.3702C8.29688 39.1695 8.64263 39.7748 9.3339 40.185C9.67954 40.3582 10.0253 40.444 10.371 40.444C10.7597 40.444 11.1165 40.347 11.4402 40.1531C13.4926 38.9 15.9607 37.7976 18.845 36.847C21.7296 35.8965 24.2737 35.4211 26.4774 35.4211C27.73 35.4211 28.9621 35.5722 30.1718 35.8748C31.3814 36.1771 32.365 36.4909 33.1208 36.8144C33.8763 37.1387 34.9457 37.657 36.3291 38.3702L37.2365 38.8239C38.7483 39.5806 40.4551 39.9589 42.3559 39.9589C45.6188 39.9589 49.6047 38.7057 54.3146 36.1996C54.4661 36.1133 54.6494 36.0162 54.8655 35.9078C55.6214 35.519 56.0001 34.9036 56.0001 34.0608V9.33313C56.0007 8.57704 55.6657 7.98316 54.9969 7.55068ZM12.4445 15.5233C17.025 12.9737 21.1729 11.6127 24.8893 11.4399V17.824C21.2377 17.9755 17.0892 19.25 12.4445 21.6483V15.5233ZM24.8894 31.3704C21.0218 31.6727 16.8733 32.8613 12.4446 34.9356V28.9396C16.8304 26.758 20.9789 25.494 24.8894 25.1482V31.3704ZM51.852 32.8296C48.1143 34.8168 44.9492 35.8104 42.3568 35.8104C41.2987 35.8104 40.3152 35.6263 39.4078 35.2594V29.1673C42.6272 30.1395 46.775 29.3731 51.8521 26.8663V32.8296H51.852ZM51.852 18.9912C46.754 21.8428 42.6054 22.8149 39.4077 21.9081V29.1665C38.9757 29.0375 38.5545 28.8752 38.1436 28.6806C35.832 27.5355 33.6981 26.6495 31.7435 26.0229C29.7879 25.3966 27.7083 25.0831 25.5046 25.0831H24.889V17.8886C25.4505 17.8237 25.9799 17.7915 26.4767 17.7915C26.9517 17.7915 27.4275 17.8135 27.9026 17.8564C28.3781 17.8993 28.8052 17.9426 29.1828 17.9858C29.5603 18.029 29.9868 18.1097 30.4631 18.2288C30.9385 18.3473 31.3168 18.4391 31.5973 18.5039C31.8786 18.5692 32.2673 18.7041 32.7646 18.9093C33.2618 19.115 33.6122 19.2554 33.8176 19.331C34.0228 19.4066 34.3956 19.5739 34.9361 19.8332C35.4756 20.0927 35.8163 20.2548 35.9564 20.3194C36.0975 20.3842 36.4699 20.568 37.0748 20.8708C37.6797 21.173 38.0367 21.3568 38.1443 21.4217C38.5544 21.6163 38.9759 21.7785 39.4079 21.9079V15.5561C40.1211 15.7287 40.9637 15.8156 41.9356 15.8156C44.8955 15.8156 48.2013 14.8322 51.8527 12.8665V18.9913H51.852V18.9912Z" fill="black"/>
    </svg>
      `;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url:
          "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(isLast ? flagSVG : svg),
        fillColor: "#EB00FF",
      }}
      onClick={() => {
        setShowInfoWindow(null);
        setSelectedMarker(id);
      }}
      clusterer={clusterer}
    >
      {(showInfoWindow === id || selectedMarker === id) && (
        <InfoWindow
          visible={mark && (showInfoWindow === id || selectedMarker === id)}
          onCloseClick={() => {
            handleMouseExit();
            setShowInfoWindow(null);
            setSelectedMarker(null);
          }}
          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}
          position={mark ? { lat, lng } : undefined}
        >
          {!finalData ? (
            <Box>
              <StyledTypo>Loading</StyledTypo>
            </Box>
          ) : (
            <Box>
              <Avatar
                alt={finalData?.plate_id}
                src={finalData?.img_url}
                sx={{
                  width: "100%",
                  height: 90,
                  marginTop: "10px",
                  marginBottom: "10px",
                }}
                variant="rounded"
              >
                <ImageIcon />
              </Avatar>
              <table>
                <tr>
                  <th>
                    <StyledTypo>Truck No</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.plate_id}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Date</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format("YYYY-MM-DD")}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format("hh:mm:ss")}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Color</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.color}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Size</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.size}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Capacity</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.capcity ?? "-"}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Bin Count</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.binCount}</Content>
                  </td>
                </tr>
              </table>
            </Box>
          )}
        </InfoWindow>
      )}
    </Marker>
  );
};

const ContainerMarker = (props) => {
  const {
    clusterer,
    lat,
    lng,
    data,
    handleClickContainer,
    selectedContainer,
    workplanList,
    containerAllDetails,
    handleSaveExecuteNow,
    handleSaveExecuteNext,
    visible = true,
  } = props;
  const sensorError = (item) =>
    Number(item?.HEIGHT) === 99 || Number(item?.HEIGHT) === 9999 ? true : false;

  //const colors =[ '#FFC530','#41C76D','#EF0C1A']
  // const color = data?.FULL_ALARM === 1 ? "#EF0C1A" : data?.VOLUME_EMPTY === 1 ? "#41C76D" : "#FFC530"
  const color =
    data?.is_online === false || sensorError(data)
      ? "#808080"
      : data?.FULL_ALARM === 1
      ? "#EF0C1A"
      : data?.ACTUAL_VOLUME <= data?.EMPTY_ALARM_THRESHOLD
      ? "#41C76D"
      : "#FFC530";

  console.log("data", data);

  const svg = `
  <svg width="30" height="40" viewBox="0 0 59 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M29.4693 48.7395C40.1119 48.7395 48.7395 40.1119 48.7395 29.4693C48.7395 18.8267 40.1119 10.1992 29.4693 10.1992C18.8267 10.1992 10.1992 18.8267 10.1992 29.4693C10.1992 40.1119 18.8267 48.7395 29.4693 48.7395Z" fill="white"/>
  <path d="M29.4694 0C13.194 0 0 13.194 0 29.4694C0 43.054 20.5722 69.7891 27.3427 78.2089C28.4278 79.5544 30.511 79.5544 31.5961 78.2089C38.3666 69.7891 58.9388 43.0974 58.9388 29.4694C58.9388 13.194 45.7448 0 29.4694 0ZM29.4694 53.2533C16.3622 53.2533 5.72896 42.62 5.72896 29.5128C5.72896 16.4056 16.3622 5.77236 29.4694 5.77236C42.5766 5.77236 53.2099 16.4056 53.2099 29.5128C53.2099 42.62 42.5766 53.2533 29.4694 53.2533Z" fill="${color}"/>
  <mask id="mask0_1416_7681" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="20" y="20" width="19" height="19">
  <rect x="20.4355" y="20.5234" width="18" height="18.0806" fill="#181C32"/>
  <rect x="20.4355" y="20.5234" width="18" height="18.0806" fill="black" fill-opacity="0.2"/>
  </mask>
  <g mask="url(#mask0_1416_7681)">
  <path d="M25.6855 36.3436C25.273 36.3436 24.92 36.1962 24.6265 35.9014C24.3325 35.6061 24.1855 35.2513 24.1855 34.8369V25.0433H23.4355V23.5366H27.1855V22.7832H31.6855V23.5366H35.4355V25.0433H34.6855V34.8369C34.6855 35.2513 34.5388 35.6061 34.2453 35.9014C33.9513 36.1962 33.598 36.3436 33.1855 36.3436H25.6855ZM33.1855 25.0433H25.6855V34.8369H33.1855V25.0433ZM27.1855 33.3302H28.6855V26.55H27.1855V33.3302ZM30.1855 33.3302H31.6855V26.55H30.1855V33.3302Z" fill="#181C32"/>
  <path d="M25.6855 36.3436C25.273 36.3436 24.92 36.1962 24.6265 35.9014C24.3325 35.6061 24.1855 35.2513 24.1855 34.8369V25.0433H23.4355V23.5366H27.1855V22.7832H31.6855V23.5366H35.4355V25.0433H34.6855V34.8369C34.6855 35.2513 34.5388 35.6061 34.2453 35.9014C33.9513 36.1962 33.598 36.3436 33.1855 36.3436H25.6855ZM33.1855 25.0433H25.6855V34.8369H33.1855V25.0433ZM27.1855 33.3302H28.6855V26.55H27.1855V33.3302ZM30.1855 33.3302H31.6855V26.55H30.1855V33.3302Z" fill="black" fill-opacity="0.2"/>
  </g>
  </svg>
  

  `;
  console.log(" showDetail", selectedContainer);

  const handleClick = (e) => {
    console.log(" click", e);

    handleClickContainer(data);
  };

  return (
    <Marker
      clusterer={clusterer}
      position={{ lat, lng }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
        fillColor: "#EB00FF",
      }}
      onClick={handleClick}
      visible={visible}
    >
      {selectedContainer === data?.CONTAINER_ID && (
        <InfoWindowF
          visible={selectedContainer === data?.CONTAINER_ID}
          onCloseClick={() => {
            handleClickContainer(null);
          }}
          position={{ lat, lng }}
        >
          <Box>
            <Box sx={{ borderBottom: (theme) => theme.palette.grey.main }}>
              <Typography fontSize={"medium"} fontWeight={"300"}>
                {translate("Container")} :{" "}
                <Typography
                  component={"span"}
                  fontSize={"medium"}
                  fontWeight={"400"}
                  style={{ cursor: "pointer" }}
                  color={"purple"}
                >
                  {Number(containerAllDetails?.CONTAINER_NAME)}
                </Typography>
              </Typography>
            </Box>
            <Box>
              <StyledTypo2 fontSize={"small"} fontWeight={"400"}>
                {containerAllDetails?.CONTAINER_ADDRESS}
              </StyledTypo2>
              <Box textAlign={"left"}>
                <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                  {translate("Container Id")} :{" "}
                  <StyledTypo2
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                  >
                    {Number(containerAllDetails?.CONTAINER_ID) ?? "-"}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                  {translate("Type")} :{" "}
                  <StyledTypo2
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                  >
                    {containerAllDetails?.CONTAINER_TYPE ?? "-"}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                  {translate("Last updated")}:{" "}
                  <StyledTypo2
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                  >
                    {containerAllDetails?.UPDATED_AT
                      ? momentTz(containerAllDetails?.UPDATED_AT)
                          .tz("Israel")
                          .format("LT ddd, MMM DD") ?? "-"
                      : "-"}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                  {translate("Code Id")}:{" "}
                  <StyledTypo2
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                  >
                    {data?.code_id ?? "-"}
                    {}
                  </StyledTypo2>
                </StyledTypo2>
                <Box pt={"10px"} pb={"10px"}>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Last Collected")}:{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {containerAllDetails?.LAST_PICKUP_DATE ?? "-"}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Next Collection")} :{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {data?.next_schedule_date
                        ? moment(data?.next_schedule_date).format(
                            "YYYY-MM-DD LT"
                          )
                        : "- "}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Volume")}{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {Math.round(containerAllDetails?.ACTUAL_VOLUME)}%
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Weight")} :{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {Math.round(containerAllDetails?.ACTUAL_WEIGHT)}KG
                    </StyledTypo2>
                  </StyledTypo2>
                </Box>

                <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                  {translate("Visit Frequency")} :{" "}
                  <StyledTypo2
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                  >
                    {translate("Once a week")}
                  </StyledTypo2>
                </StyledTypo2>
              </Box>
              <Box
                pt={"15px"}
                display={"flex"}
                alignItems={"center"}
                gap={"14px"}
              >
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  sx={{
                    width: "33%",
                    height: "58px",
                    borderRadius: "6.18px",
                    background: "#41C76D",
                  }}
                  justifyContent={"center"}
                >
                  <img src={deleteDriver} alt={"del"} />
                </Box>
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  flexDirection={"column"}
                  pt={"14px"}
                  sx={{
                    width: "33%",
                    height: "58px",
                    borderRadius: "6.18px",
                    background: "#E2963D",
                  }}
                  justifyContent={"center"}
                >
                  <img src={thermostat} alt={"dthermostatel"} />
                  <p style={{ color: "#fff" }}>
                    {containerAllDetails?.TEMPERATURE}C
                  </p>
                </Box>
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  sx={{
                    width: "33%",
                    height: "58px",
                    borderRadius: "6.18px",
                    background: "#FFB9BD",
                  }}
                  justifyContent={"center"}
                >
                  <img src={alarmSvg} alt={"alarmSvg"} />
                </Box>
              </Box>
            </Box>
          </Box>
        </InfoWindowF>
      )}
    </Marker>
  );
};
const TruckWeightMarker = (props) => {
  const {
    clusterer,
    lat,
    lng,
    data,
    handleClickTruckWeight,
    selectedTruckWeight,
    visible = true,
  } = props;

  //const colors =[ '#FFC530','#41C76D','#EF0C1A']
  // const color = data?.FULL_ALARM === 1 ? "#EF0C1A" : data?.VOLUME_EMPTY === 1 ? "#41C76D" : "#FFC530"

  console.log("data", data);

  const svg = `
  <svg width="34" height="47" viewBox="0 0 34 47" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_315_13163)">
<path d="M16.9824 0C7.60332 0 0 7.75148 0 17.3133C0 25.2942 11.8552 41.0011 15.7568 45.9477C16.3821 46.7382 17.5826 46.7382 18.2079 45.9477C22.1096 41.0011 33.9647 25.3197 33.9647 17.3133C33.9647 7.75148 26.3614 0 16.9824 0ZM16.9824 31.2863C9.42906 31.2863 3.30143 25.0393 3.30143 17.3388C3.30143 9.63829 9.42906 3.39126 16.9824 3.39126C24.5357 3.39126 30.6633 9.63829 30.6633 17.3388C30.6633 25.0393 24.5357 31.2863 16.9824 31.2863Z" fill="#41C76D"/>
<mask id="mask0_315_13163" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="9" y="9" width="16" height="17">
<path d="M24.7798 9.3999H9.22046V25.2624H24.7798V9.3999Z" fill="white"/>
</mask>
<g mask="url(#mask0_315_13163)">
<path d="M14.7132 16.5563C14.5397 17.8528 15.4334 19.0511 16.7055 19.2282C17.9773 19.4053 19.1538 18.4942 19.3272 17.1976C19.5007 15.9011 18.6073 14.7019 17.3352 14.5251C16.0628 14.3483 14.8869 15.2591 14.7132 16.5563Z" fill="black"/>
<path d="M12.1909 17.0854C12.2033 18.3964 12.7144 19.6232 13.6302 20.5388C13.6995 20.6076 13.7865 20.6509 13.8821 20.6645C14.021 20.6837 14.1617 20.6344 14.2596 20.5331C14.431 20.3545 14.4283 20.0667 14.2528 19.8911C12.7094 18.3473 12.6852 15.812 14.1994 14.2382C15.0615 13.3421 16.3079 12.9088 17.5337 13.0793C18.3746 13.1962 19.1388 13.5781 19.7449 14.1843C21.288 15.7275 21.3122 18.2631 19.7986 19.8376C19.7154 19.9236 19.67 20.0382 19.6712 20.159C19.6723 20.2796 19.7198 20.3929 19.8042 20.4774C19.9723 20.6464 20.2673 20.6431 20.4327 20.4711C22.2896 18.541 22.2602 15.4301 20.3673 13.5369C19.6237 12.7933 18.6855 12.3246 17.6543 12.1812C16.1514 11.9722 14.6233 12.5044 13.565 13.604C12.6669 14.5379 12.1788 15.7744 12.1909 17.0854Z" fill="black"/>
<path d="M21.4076 12.4468C21.2273 12.2663 20.9097 12.2702 20.7333 12.4536C20.6445 12.5463 20.5962 12.6687 20.5976 12.7988C20.5991 12.9287 20.6501 13.0496 20.7407 13.1407C22.8433 15.2431 22.8754 18.6975 20.8135 20.8414C19.6388 22.0624 17.9411 22.6524 16.2714 22.4209C15.1265 22.2621 14.0844 21.741 13.2592 20.9156C11.1566 18.8132 11.1238 15.3586 13.1861 13.2144C13.3695 13.0237 13.3671 12.7161 13.1798 12.5279C12.9985 12.3475 12.6841 12.3508 12.5074 12.5345C10.0774 15.0609 10.1154 19.1316 12.5923 21.6087C13.5647 22.5808 14.7917 23.1942 16.1414 23.3818C18.1077 23.6552 20.1083 22.9597 21.4931 21.5206C23.9228 18.9948 23.8848 14.9244 21.4076 12.4468Z" fill="black"/>
<path d="M22.4512 11.3625C22.2589 11.171 21.9241 11.1755 21.7377 11.3695C21.5439 11.5715 21.5472 11.8972 21.7451 12.0953C24.4131 14.7627 24.4547 19.1465 21.8374 21.8656C21.7436 21.9633 21.692 22.0926 21.6934 22.2297C21.6949 22.3668 21.7486 22.4952 21.8445 22.5908C21.9223 22.669 22.0208 22.7175 22.1285 22.7325C22.2845 22.7541 22.4447 22.6994 22.5553 22.5842C25.5613 19.4601 25.5141 14.4262 22.4512 11.3625Z" fill="black"/>
<path d="M12.2542 21.9599C9.58651 19.2928 9.54554 14.9096 12.1619 12.1896C12.256 12.0921 12.3076 11.9623 12.3062 11.8255C12.3047 11.6881 12.251 11.5599 12.1551 11.4638C11.964 11.2734 11.6314 11.2776 11.4441 11.4713C8.43887 14.5954 8.48578 19.6292 11.5485 22.6932C11.6269 22.7711 11.7254 22.8195 11.8334 22.8349C11.9906 22.8565 12.1507 22.8015 12.2622 22.6857C12.456 22.484 12.4524 22.1583 12.2542 21.9599Z" fill="black"/>
</g>
</g>
<defs>
<clipPath id="clip0_315_13163">
<rect width="34" height="47" fill="white"/>
</clipPath>
</defs>
</svg>

  

  `;

  const handleClick = (e) => {
    console.log(" click", e);

    handleClickTruckWeight(data?.id ?? data?.SENSOR_WEIGHT_ID);
  };
  return (
    <Marker
      clusterer={clusterer}
      position={{ lat, lng }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
        fillColor: "#EB00FF",
      }}
      onClick={handleClick}
      visible={visible}
    >
      {(data?.id
        ? selectedTruckWeight === data?.id
        : selectedTruckWeight === data?.SENSOR_WEIGHT_ID) && (
        <InfoWindowF
          visible={
            data?.id
              ? selectedTruckWeight === data?.id
              : selectedTruckWeight === data?.SENSOR_WEIGHT_ID
          }
          onCloseClick={() => {
            handleClickTruckWeight(null);
          }}
          position={{ lat, lng }}
        >
          {
            <Box>
              <Box sx={{ borderBottom: (theme) => theme.palette.grey.main }}>
                <Typography fontSize={"medium"} fontWeight={"300"}>
                  {translate("Truck Weight")} :{" "}
                  <Typography
                    component={"span"}
                    fontSize={"medium"}
                    fontWeight={"400"}
                    style={{ cursor: "pointer" }}
                    color={"purple"}
                  >
                    {Number(data?.SENSOR_WEIGHT_ID)}
                  </Typography>
                </Typography>
              </Box>
              <Box>
                <Box textAlign={"left"}>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Weight Net")} :{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {data?.WEIGHT_DATA_NET ?? "-"}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("Weight Gross")}:{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {data?.WEIGHT_DATA_GROSS ?? "-"}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    Updated at:{" "}
                    {
                      <StyledTypo2
                        component={"span"}
                        fontSize={"medium"}
                        fontWeight={"400"}
                      >
                        {console.log(
                          "selectedTruckWeight",
                          selectedTruckWeight,
                          data
                        )}

                        {data?.TRUCK_UPDATE_TIME
                          ? momentTz
                              .utc(
                                data?.TRUCK_UPDATE_TIME,
                                "YYYY/MM/DD HH:mm:ss"
                              )
                              .tz("Israel")
                              .format("YYYY/MM/DD HH:mm:ss")
                          : data?.WEIGHT_DATA_TIME
                          ? momentTz
                              .utc(data?.WEIGHT_DATA_TIME, "DD/MM/YY HH:mm")
                              .format("YYYY/MM/DD HH:mm")
                          : "-"}
                      </StyledTypo2>
                    }
                  </StyledTypo2>
                  <StyledTypo2 fontSize={"medium"} fontWeight={"300"}>
                    {translate("GPS ID")}:{" "}
                    <StyledTypo2
                      component={"span"}
                      fontSize={"medium"}
                      fontWeight={"400"}
                    >
                      {data?.TRUCK_GPS_ID ?? "-"}
                      {}
                    </StyledTypo2>
                  </StyledTypo2>
                </Box>
              </Box>
            </Box>
          }
        </InfoWindowF>
      )}
    </Marker>
  );
};

const CustomMarker1 = (props) => {
  const { lat, lng } = props;

  return <Marker position={{ lat, lng }}></Marker>;
};

const CityMarker = (props) => {
  const { lat, lng, data, handleClick, visible = true } = props;
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);

  const handleMouseOver = (e) => {
    setShowInfoWindow(data?.PLATE_ID);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  const svg = `
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 1.19922C29.5301 1.19922 34.0601 3.25853 37.3547 6.5531C40.6492 10.2595 42.7083 14.3776 42.7083 19.3195C42.7083 24.2613 40.6492 29.6149 37.3547 32.9095L25 45.6761L12.6454 32.9095C9.3508 29.6149 7.29175 24.6731 7.29175 19.3195C7.29175 14.3776 8.93898 10.2595 12.6454 6.5531C15.9399 3.25853 20.47 1.19922 25 1.19922Z" fill="#EF5411"/>
  <path d="M25 36.4584C33.9169 36.4584 41.1457 29.2297 41.1457 20.3127C41.1457 11.3957 33.9169 4.16699 25 4.16699C16.083 4.16699 8.85425 11.3957 8.85425 20.3127C8.85425 29.2297 16.083 36.4584 25 36.4584Z" fill="white"/>
  <text x="12" y="22" fill="red" font-size="12" alignment-baseline="middle">${data?.LIFT_COUNT}</text>
  </svg>`;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        handleClick(data);
      }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
        fillColor: "#EB00FF",
      }}
      visible={visible}
    >
      {showInfoWindow === data?.PLATE_ID && (
        <InfoWindow
          visible={showInfoWindow === data?.PLATE_ID}
          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}
        >
          <table>
            <tr>
              <th>
                <StyledTypo>Truck No</StyledTypo>
              </th>
              <td>
                <Content>{data?.PLATE_ID}</Content>
              </td>
            </tr>
            <tr>
              <th>
                <StyledTypo>Lift Count</StyledTypo>
              </th>
              <td>
                <Content>{data?.LIFT_COUNT}</Content>
              </td>
            </tr>
          </table>
        </InfoWindow>
      )}
    </Marker>
  );
};

const VechileMarker = (props) => {
  const { lat, lng, data, handleClick, visible = true } = props;
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const handleMouseOver = (e) => {
    setShowInfoWindow(data?.name);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  const offlineSvg = `
  <svg width="32" height="42" viewBox="0 0 56 72" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M56.6199 25.6329C58.5303 47.6121 35.6791 66.5463 29.7517 71.0664C29.3552 71.3711 28.8696 71.5371 28.3696 71.5389C27.8695 71.5407 27.3828 71.3782 26.9841 71.0763C21.2947 66.7683 0 49.2401 0 28.2574C0.0305517 20.9796 2.85622 13.9918 7.89293 8.73834C12.9296 3.48488 19.7923 0.367456 27.0623 0.0304632C34.3324 -0.30653 41.454 2.16267 46.9551 6.92767C52.4562 11.6927 55.9162 18.3891 56.6199 25.6329Z" fill="#E64C3C"/>
  <path d="M28.366 51.8061C41.3078 51.8061 51.7993 41.3147 51.7993 28.3728C51.7993 15.4309 41.3078 4.93945 28.366 4.93945C15.4241 4.93945 4.93262 15.4309 4.93262 28.3728C4.93262 41.3147 15.4241 51.8061 28.366 51.8061Z" fill="white"/>
  <path d="M41.1471 33.6084C39.6874 33.6084 38.498 34.7978 38.498 36.2575C38.498 37.7172 39.6874 38.9065 41.1471 38.9065C42.6068 38.9065 43.7962 37.7172 43.7962 36.2575C43.7962 34.7978 42.6068 33.6084 41.1471 33.6084Z" fill="black"/>
  <path d="M25.4137 33.6084C23.954 33.6084 22.7646 34.7978 22.7646 36.2575C22.7646 37.7172 23.954 38.9065 25.4137 38.9065C26.8734 38.9065 28.0628 37.7172 28.0628 36.2575C28.0628 34.7978 26.8734 33.6084 25.4137 33.6084Z" fill="black"/>
  <path d="M18.9811 33.6084C17.5214 33.6084 16.332 34.7978 16.332 36.2575C16.332 37.7172 17.5214 38.9065 18.9811 38.9065C20.4408 38.9065 21.6302 37.7172 21.6302 36.2575C21.6302 34.7978 20.4408 33.6084 18.9811 33.6084Z" fill="black"/>
  <path d="M31.3069 26.2013L28.82 16.5241L30.4419 16.0375C30.7122 15.9835 30.8744 15.6591 30.8203 15.3888C30.7122 15.1185 30.4419 14.9563 30.1715 15.0104C29.6309 15.1725 11.4659 19.876 11.4118 19.876C11.0874 19.9841 10.9252 20.2544 11.0334 20.5248L13.6284 30.7426C13.6824 31.0129 14.0068 31.2292 14.2771 31.121L30.9284 26.8501C31.2528 26.796 31.415 26.4716 31.3069 26.2013ZM17.0884 27.7692C16.4396 27.9313 15.7909 27.5529 15.6287 26.9041L14.6015 22.9576C14.4393 22.3088 14.8177 21.6601 15.4665 21.4979C16.0612 21.3357 16.764 21.7141 16.9262 22.3629L17.9534 26.3095C18.1156 26.9582 17.7371 27.607 17.0884 27.7692ZM21.954 26.5257C21.3053 26.6879 20.6565 26.3095 20.4943 25.6607L19.4671 21.7141C19.3049 21.0654 19.6834 20.4166 20.3321 20.2544C20.9268 20.0923 21.6296 20.4707 21.7918 21.1194L22.819 25.066C22.9812 25.7148 22.6028 26.3635 21.954 26.5257ZM26.8197 25.2282C26.1709 25.3904 25.5222 25.012 25.36 24.3632L24.3868 20.4707C24.2247 19.8219 24.6031 19.1732 25.2518 19.011C25.8465 18.8488 26.5493 19.2272 26.7115 19.876L27.7387 23.8226C27.8469 24.4173 27.4684 25.066 26.8197 25.2282Z" fill="black"/>
  <path d="M45.5252 25.3912L43.1465 19.9308C43.0383 19.7146 42.8762 19.6064 42.6599 19.6064H34.2261C33.9558 19.6064 33.6855 19.8227 33.6855 20.1471V31.6084H29.847L29.3605 28.3646L28.2792 28.6349L28.7117 31.6084H14.8717C14.5473 31.6084 14.3311 31.8246 14.3311 32.149V36.2578C14.3311 36.5821 14.5473 36.7984 14.8717 36.7984H15.3042C14.9798 34.5818 16.7098 32.5274 18.9804 32.5274C20.332 32.5274 21.5214 33.2843 22.1701 34.3656C22.8189 33.2843 24.0083 32.5274 25.3598 32.5274C27.7386 32.5274 29.4145 34.744 29.0361 36.7984H37.4699C37.0914 34.744 38.7674 32.5274 41.1461 32.5274C43.4708 32.5274 45.1468 34.6359 44.8224 36.6903C45.2549 36.5281 45.5793 36.0956 45.5793 35.5549V32.2031V32.0949V25.6074C45.5793 25.5533 45.5793 25.4993 45.5252 25.3912ZM44.498 27.3915H36.7671V20.6877H42.2815L44.498 25.7155V27.3915Z" fill="black"/>
  </svg>
  `;
  const onlineSvg = `
  <svg width="32" height="42" viewBox="0 0 56 72" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M56.6199 25.6329C58.5303 47.6121 35.6791 66.5463 29.7517 71.0664C29.3552 71.3711 28.8696 71.5371 28.3696 71.5389C27.8695 71.5407 27.3828 71.3782 26.9841 71.0763C21.2947 66.7683 0 49.2401 0 28.2574C0.0305517 20.9796 2.85622 13.9918 7.89293 8.73834C12.9296 3.48488 19.7923 0.367456 27.0623 0.0304632C34.3324 -0.30653 41.454 2.16267 46.9551 6.92767C52.4562 11.6927 55.9162 18.3891 56.6199 25.6329Z" fill="#41C76D"/>
  <path d="M28.366 51.8061C41.3078 51.8061 51.7993 41.3147 51.7993 28.3728C51.7993 15.4309 41.3078 4.93945 28.366 4.93945C15.4241 4.93945 4.93262 15.4309 4.93262 28.3728C4.93262 41.3147 15.4241 51.8061 28.366 51.8061Z" fill="white"/>
  <path d="M41.1471 33.6084C39.6874 33.6084 38.498 34.7978 38.498 36.2575C38.498 37.7172 39.6874 38.9065 41.1471 38.9065C42.6068 38.9065 43.7962 37.7172 43.7962 36.2575C43.7962 34.7978 42.6068 33.6084 41.1471 33.6084Z" fill="black"/>
  <path d="M25.4137 33.6084C23.954 33.6084 22.7646 34.7978 22.7646 36.2575C22.7646 37.7172 23.954 38.9065 25.4137 38.9065C26.8734 38.9065 28.0628 37.7172 28.0628 36.2575C28.0628 34.7978 26.8734 33.6084 25.4137 33.6084Z" fill="black"/>
  <path d="M18.9811 33.6084C17.5214 33.6084 16.332 34.7978 16.332 36.2575C16.332 37.7172 17.5214 38.9065 18.9811 38.9065C20.4408 38.9065 21.6302 37.7172 21.6302 36.2575C21.6302 34.7978 20.4408 33.6084 18.9811 33.6084Z" fill="black"/>
  <path d="M31.3069 26.2013L28.82 16.5241L30.4419 16.0375C30.7122 15.9835 30.8744 15.6591 30.8203 15.3888C30.7122 15.1185 30.4419 14.9563 30.1715 15.0104C29.6309 15.1725 11.4659 19.876 11.4118 19.876C11.0874 19.9841 10.9252 20.2544 11.0334 20.5248L13.6284 30.7426C13.6824 31.0129 14.0068 31.2292 14.2771 31.121L30.9284 26.8501C31.2528 26.796 31.415 26.4716 31.3069 26.2013ZM17.0884 27.7692C16.4396 27.9313 15.7909 27.5529 15.6287 26.9041L14.6015 22.9576C14.4393 22.3088 14.8177 21.6601 15.4665 21.4979C16.0612 21.3357 16.764 21.7141 16.9262 22.3629L17.9534 26.3095C18.1156 26.9582 17.7371 27.607 17.0884 27.7692ZM21.954 26.5257C21.3053 26.6879 20.6565 26.3095 20.4943 25.6607L19.4671 21.7141C19.3049 21.0654 19.6834 20.4166 20.3321 20.2544C20.9268 20.0923 21.6296 20.4707 21.7918 21.1194L22.819 25.066C22.9812 25.7148 22.6028 26.3635 21.954 26.5257ZM26.8197 25.2282C26.1709 25.3904 25.5222 25.012 25.36 24.3632L24.3868 20.4707C24.2247 19.8219 24.6031 19.1732 25.2518 19.011C25.8465 18.8488 26.5493 19.2272 26.7115 19.876L27.7387 23.8226C27.8469 24.4173 27.4684 25.066 26.8197 25.2282Z" fill="black"/>
  <path d="M45.5252 25.3912L43.1465 19.9308C43.0383 19.7146 42.8762 19.6064 42.6599 19.6064H34.2261C33.9558 19.6064 33.6855 19.8227 33.6855 20.1471V31.6084H29.847L29.3605 28.3646L28.2792 28.6349L28.7117 31.6084H14.8717C14.5473 31.6084 14.3311 31.8246 14.3311 32.149V36.2578C14.3311 36.5821 14.5473 36.7984 14.8717 36.7984H15.3042C14.9798 34.5818 16.7098 32.5274 18.9804 32.5274C20.332 32.5274 21.5214 33.2843 22.1701 34.3656C22.8189 33.2843 24.0083 32.5274 25.3598 32.5274C27.7386 32.5274 29.4145 34.744 29.0361 36.7984H37.4699C37.0914 34.744 38.7674 32.5274 41.1461 32.5274C43.4708 32.5274 45.1468 34.6359 44.8224 36.6903C45.2549 36.5281 45.5793 36.0956 45.5793 35.5549V32.2031V32.0949V25.6074C45.5793 25.5533 45.5793 25.4993 45.5252 25.3912ZM44.498 27.3915H36.7671V20.6877H42.2815L44.498 25.7155V27.3915Z" fill="black"/>
  </svg>
  `;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        handleClick(data?.name);
      }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url:
          "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(
            data?.status === "online" ? onlineSvg : offlineSvg
          ),
        fillColor: "#EB00FF",
      }}
      visible={visible}
    >
      {showInfoWindow === data?.name && (
        <InfoWindow
          visible={showInfoWindow === data?.name}
          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}
        >
          <table>
            <tr>
              <th>
                <StyledTypo>{translate("Truck No")}</StyledTypo>
              </th>
              <td>
                <Content>{data?.name}</Content>
              </td>
            </tr>
          </table>
        </InfoWindow>
      )}
    </Marker>
  );
};
export default function FilterMap({
  center,
  zoom,
  onLoad,
  onUnmount,
  handleZoomChanged,
  mapLoading,
  searchMode,
  allMarkers,
  polygons,
  containersLiftsList,
  vechilesList,
  newVechiles,
  currentLatLng,
  handleVehicleClick,
  singleVehicleMode,
  setSingleVehicleMode,
  containerPins,
  containersMarkerList,
  handleClickContainer,
  containerAllDetails,
  selectedContainer,
  workplanList,
  handleSaveExecuteNow,
  handleSaveExecuteNext,
  polygonObj,
  radiusCircle,
  lineCoord,
  pins,
  onClickMarker,
  selectedMarker,
  setSelectedMarker,
  route,
  activeMapTab
}) {
  const dispatch = useDispatch();
  const {
    loading,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    plate_event,
    selectedDate: { dateFrom },
    cityData,
    container: { containerlist, containerMarker },
   
    searchMode: dataSearchMode,
    searchValue,
    containersData,
    vehicle: { vehicleList },
    truckWeight: { truckWeightList: truckWeightListData },
    searchPolygon,
    selectedTruckWeightDetail,
  } = useSelector((state) => state.mapReducer);
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU",
  });

  return (
    <Card>
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onZoomChanged={handleZoomChanged}
        >
          {mapLoading && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "#fff",
                zIndex: 999,
                background: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <CircularProgress />
            </Box>
          )}

          {singleVehicleMode ? (
            <>
              {lineCoord.length &&
                lineCoord?.map((lineCord) => (
                  <>
                    {route &&
                      lineCord?.lineCoord.map((data) => (
                        <Polyline
                          path={data}
                          geodesic={false}
                          options={{
                            strokeColor: "#7854C2",
                            strokeOpacity: 1,
                            strokeWeight: 7,
                          }}
                        />
                      ))}
                    {console.log("lineCord?.markers", lineCord?.markers)}
                    {pins &&
                      lineCord?.markers.map((mark, i) => (
                        <CustomMarker
                          key={mark["EVENT_ID"]}
                          lat={mark?.lat}
                          lng={mark?.lng}
                          onClick={onClickMarker}
                          id={mark["EVENT_ID"]}
                          num={i + 1}
                          isLast={i + 1 === allMarkers.length}
                          selectedMarker={selectedMarker}
                          setSelectedMarker={setSelectedMarker}
                          mark={mark}
                        />
                      ))}
                    {lineCord?.polygon && (
                      <Polygon
                        paths={lineCord?.polygon}
                        options={{
                          fillColor: "#E4E3E1",
                          strokeColor: "#228B22",
                          strokeWeight: 1,
                        }}
                      />
                    )}
                  </>
                ))}
              {console.log(
                "newVechiles",
                newVechiles,
                newVechiles?.filter(
                  (el) =>
                    el?.status === "online" &&
                    el?.status !== "offline" &&
                    el?.show
                )
              )}
              {newVechiles &&
                newVechiles
                  ?.filter(
                    (el) =>
                      el?.status === "online" &&
                      el?.status !== "offline" &&
                      el?.show
                  )
                  .map((mark) => {
                    return (
                      <VechileMarker
                        lat={mark?.latitude}
                        lng={mark?.longitude}
                        data={mark}
                        handleClick={(name) => {
                          handleVehicleClick(name);
                        }}
                        singleVehicleMode={singleVehicleMode}
                        setSingleVehicleMode={setSingleVehicleMode}
                      />
                    );
                  })}
            </>
          ) : searchMode ? (
            <>
              {allMarkers &&
                allMarkers.map((mark, i) => (
                  <CustomMarker1
                    key={mark["EVENT_ID"]}
                    lat={mark?.lat}
                    lng={mark?.lng}
                  />
                ))}
              {searchMode?.lat && (
                <Circle center={searchMode} radius={radiusCircle} />
              )}

              {polygons && (
                <Polygon
                  paths={polygons}
                  options={{
                    fillColor: "#E4E3E1",
                    strokeColor: "#228B22",
                    strokeWeight: 1,
                  }}
                />
              )}

            
            </>
          ) : (
            <>
              {vechilesList &&
                vechilesList
                  ?.filter((el) => el?.show)
                  .map((mark) => (
                    <CityMarker
                      lat={Number(mark?.lat)}
                      lng={Number(mark?.lng)}
                      data={mark}
                      handleClick={(data) => handleVehicleClick(data?.PLATE_ID)}
                    />
                  ))}

              {newVechiles &&
                newVechiles
                  ?.filter((el) => el?.show && el?.gps_id)
                  .map((mark) => {
                    const detail = currentLatLng.find(
                      (data) => String(data?.id) === String(mark?.gps_id)
                    );
                    console.log("detail", detail);
                    return (
                      <VechileMarker
                        lat={detail?.latitude}
                        lng={detail?.longitude}
                        data={mark}
                        handleClick={(name) => {
                          handleVehicleClick(name);
                        }}
                        singleVehicleMode={singleVehicleMode}
                        setSingleVehicleMode={setSingleVehicleMode}
                      />
                    );
                  })}
                  {console.log('containerLifts',containersLiftsList)}
                     {containersLiftsList &&
                containersLiftsList
                  ?.filter((el) => el?.show)
                  .map((mark) => {
                    return (
                      <ContainerMarker
                        lat={mark?.latitude}
                        lng={mark?.longitude}
                        data={mark}
                        handleClickContainer={handleClickContainer}
                        selectedContainer={selectedContainer}
                        containerAllDetails={containerAllDetails}
                        workplanList={workplanList}
                        handleSaveExecuteNow={handleSaveExecuteNow}
                        handleSaveExecuteNext={handleSaveExecuteNext}
                      />
                    );
                  })}

             
              {polygonObj?.type === "multi" ? (
                polygonObj?.data?.map((poly) => (
                  <Polygon
                    paths={poly}
                    options={{
                      fillColor: "#E4E3E1",
                      strokeColor: "#228B22",
                      strokeWeight: 1,
                    }}
                  />
                ))
              ) : (
                <Polygon
                  paths={polygonObj?.data}
                  options={{
                    fillColor: "#E4E3E1",
                    strokeColor: "#228B22",
                    strokeWeight: 1,
                  }}
                />
              )}
            </>
          )}
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}
