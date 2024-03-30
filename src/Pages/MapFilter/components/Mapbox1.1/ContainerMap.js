import Box from '@mui/material/Box';
import { Avatar } from '@mui/material';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { isArray, isEmpty } from 'lodash';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useWebSocket from 'react-use-websocket';
import axios3 from '../../../../axiosConfig3';
import ImageIcon from '@mui/icons-material/Image';

import {
  Circle,
  GoogleMap,
  InfoWindow,
  InfoWindowF,
  Marker,
  MarkerClusterer,
  Polygon,
  Polyline,
  useJsApiLoader
} from '@react-google-maps/api';

import axios1 from '../../../../axiosConfig1';
import '../custom.css';

// import Test from '../../../../assets/images/Marker.png';
import { translate } from '@/helpers/common';
import { CircularProgress } from '@mui/material';
import { orderBy } from 'lodash';
import moment from 'moment';
import momentTz from 'moment-timezone';
import { toast } from 'react-toastify';
import {
  filterDestinationStart,
  filterStart,
  setAllFilter
} from '../../../../Redux/Action/mapAction';
import {
  executeWorkplanSuccess,
  saveWorkplanSuccess
} from '../../../../Redux/Action/workplanAction';
import alarmSvg from '../../../../assets/images/alarm.svg';
import deleteDriver from '../../../../assets/images/deleteDriver.svg';
import thermostat from '../../../../assets/images/thermostat.svg';
import Header from './Header';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};
const containerStyle = {
  width: '100%',
  height: "calc(100vh - 300px)",

};

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 300,
  fontSize: '12px',
  lineHeight: '20px',
  color: '#7E8299'
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#CECCDB',
  fontSize: '14px'
}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#707070',
  fontSize: '11px'
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#363636',
  fontSize: '12px',
  fontWeight: 500
}));
const Content = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '20px',
  color: '#3F4254',
  fontWeight: 300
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
    visible = true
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
          ? 'Open'
          : data?.POSITION_CLOSE
          ? 'Close'
          : '',
        size: data?.SIZE_240_360
          ? '240/360'
          : data?.SIZE_770_1100
          ? '770/1100'
          : '',
        color: data?.COLOR_BLUE
          ? 'BLUE'
          : data?.COLOR_GREEN
          ? 'GREEN'
          : data?.COLOR_ORANGE
          ? 'ORANGE'
          : data?.COLOR_UNKNOWN
          ? 'UNKNOWN'
          : '',
        capacity: data?.CAPACITY_0
          ? '0%'
          : data?.CAPACITY_50
          ? '50%'
          : data?.CAPACITY_100
          ? '100%'
          : '',
        binCount: data?.BIN_UNIQUE,

        img_url: data?.PREVIEW_PIC_URL
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/preview_bin/${id}`, {
        params: { preview_bin_lift_status: liftStatus }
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
      ? '#EF0C1A'
      : mark?.ACTUAL_VOLUME <= mark?.EMPTY_ALARM_THRESHOLD
      ? '#41C76D'
      : '#FFC530';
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
          'data:image/svg+xml;charset=utf-8,' +
          encodeURIComponent(isLast ? flagSVG : svg),
        fillColor: '#EB00FF'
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
                  width: '100%',
                  height: 90,
                  marginTop: '10px',
                  marginBottom: '10px'
                }}
                variant="rounded"
              >
                <ImageIcon />
              </Avatar>
              <table>
                <tr>
                  <th>
                    <StyledTypo>{translate("Truck No")}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.plate_id}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Date")}</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Time")}</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('hh:mm:ss')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Color")}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.color}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Size")}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.size}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Capacity")}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.capcity ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Bin Count")}</StyledTypo>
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
    visible = true
  } = props;
  const sensorError = (item) =>
    Number(item?.HEIGHT) === 99 || Number(item?.HEIGHT) === 9999 ? true : false;

  //const colors =[ '#FFC530','#41C76D','#EF0C1A']
  // const color = data?.FULL_ALARM === 1 ? "#EF0C1A" : data?.VOLUME_EMPTY === 1 ? "#41C76D" : "#FFC530"
  const color =
    data?.is_online === false || sensorError(data)
      ? '#808080'
      : data?.FULL_ALARM === 1
      ? '#EF0C1A'
      : data?.ACTUAL_VOLUME <= data?.EMPTY_ALARM_THRESHOLD
      ? '#41C76D'
      : '#FFC530';

  console.log('data', data);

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
  console.log(' showDetail', selectedContainer);

  const handleClick = (e) => {
    console.log(' click', e);

    handleClickContainer(data);
  };

  return (
    <Marker
      clusterer={clusterer}
      position={{ lat, lng }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
        fillColor: '#EB00FF'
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
              <Typography fontSize={'medium'} fontWeight={'300'}>
                {translate('Container')} :{' '}
                <Typography
                  component={'span'}
                  fontSize={'medium'}
                  fontWeight={'400'}
                  style={{ cursor: 'pointer' }}
                  color={'purple'}
                >
                  {(containerAllDetails?.CONTAINER_NAME)}
                </Typography>
              </Typography>
            </Box>
            <Box>
              <StyledTypo2 fontSize={'small'} fontWeight={'400'}>
                {containerAllDetails?.CONTAINER_ADDRESS}
              </StyledTypo2>
              <Box textAlign={'left'}>
                <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                  {translate('Container Id')} :{' '}
                  <StyledTypo2
                    component={'span'}
                    fontSize={'medium'}
                    fontWeight={'400'}
                  >
                    {Number(containerAllDetails?.CONTAINER_ID) ?? '-'}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                  {translate('Type')} :{' '}
                  <StyledTypo2
                    component={'span'}
                    fontSize={'medium'}
                    fontWeight={'400'}
                  >
                    {containerAllDetails?.CONTAINER_TYPE ?? '-'}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                  {translate('Last updated')}:{' '}
                  <StyledTypo2
                    component={'span'}
                    fontSize={'medium'}
                    fontWeight={'400'}
                  >
                    {containerAllDetails?.UPDATED_AT
                      ? momentTz(containerAllDetails?.UPDATED_AT)
                          .tz('Israel')
                          .format('LT ddd, MMM DD') ?? '-'
                      : '-'}
                  </StyledTypo2>
                </StyledTypo2>
                <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                  {translate('Code Id')}:{' '}
                  <StyledTypo2
                    component={'span'}
                    fontSize={'medium'}
                    fontWeight={'400'}
                  >
                    {data?.code_id ?? '-'}
                    {}
                  </StyledTypo2>
                </StyledTypo2>
                <Box pt={'10px'} pb={'10px'}>
                  <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                    {translate('Last Collected')}:{' '}
                    <StyledTypo2
                      component={'span'}
                      fontSize={'medium'}
                      fontWeight={'400'}
                    >
                      {containerAllDetails?.LAST_PICKUP_DATE ?? '-'}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                    {translate('Next Collection')} :{' '}
                    <StyledTypo2
                      component={'span'}
                      fontSize={'medium'}
                      fontWeight={'400'}
                    >
                      {data?.next_schedule_date
                        ? moment(data?.next_schedule_date).format(
                            'YYYY-MM-DD LT'
                          )
                        : '- '}
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                    {translate('Volume')}{' '}
                    <StyledTypo2
                      component={'span'}
                      fontSize={'medium'}
                      fontWeight={'400'}
                    >
                      {Math.round(containerAllDetails?.ACTUAL_VOLUME)}%
                    </StyledTypo2>
                  </StyledTypo2>
                  <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                    {translate('Weight')} :{' '}
                    <StyledTypo2
                      component={'span'}
                      fontSize={'medium'}
                      fontWeight={'400'}
                    >
                      {Math.round(containerAllDetails?.ACTUAL_WEIGHT)}KG
                    </StyledTypo2>
                  </StyledTypo2>
                </Box>

                <StyledTypo2 fontSize={'medium'} fontWeight={'300'}>
                  {translate('Visit Frequency')} :{' '}
                  <StyledTypo2
                    component={'span'}
                    fontSize={'medium'}
                    fontWeight={'400'}
                  >
                    {translate('Once a week')}
                  </StyledTypo2>
                </StyledTypo2>
              </Box>
              <Box
                pt={'15px'}
                display={'flex'}
                alignItems={'center'}
                gap={'14px'}
              >
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  sx={{
                    width: '33%',
                    height: '58px',
                    borderRadius: '6.18px',
                    background: '#41C76D'
                  }}
                  justifyContent={'center'}
                >
                  <img src={deleteDriver} alt={'del'} />
                </Box>
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  flexDirection={'column'}
                  pt={'14px'}
                  sx={{
                    width: '33%',
                    height: '58px',
                    borderRadius: '6.18px',
                    background: '#E2963D'
                  }}
                  justifyContent={'center'}
                >
                  <img src={thermostat} alt={'dthermostatel'} />
                  <p style={{ color: '#fff' }}>
                    {containerAllDetails?.TEMPERATURE}C
                  </p>
                </Box>
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  sx={{
                    width: '33%',
                    height: '58px',
                    borderRadius: '6.18px',
                    background: '#FFB9BD'
                  }}
                  justifyContent={'center'}
                >
                  <img src={alarmSvg} alt={'alarmSvg'} />
                </Box>
              </Box>
            </Box>
          </Box>
        </InfoWindowF>
      )}
    </Marker>
  );
};


const CustomMarker1 = (props) => {
  const { lat, lng } = props;

  return <Marker position={{ lat, lng }}></Marker>;
};



 function ContainerMap({
  center,
  zoom,
  onLoad,
  onUnmount,
  handleZoomChanged,
  mapLoading,
  searchMode,
  allMarkers,
  polygons,
  containersList,
  containerPins,
  containersMarkerList,
  handleClickContainer,
  containerAllDetails,
  selectedContainer,
  workplanList,
  handleSaveExecuteNow,
  handleSaveExecuteNext,
  radiusCircle,
  activeMapTab
}) {
  console.log('containersMarkerList',containersMarkerList)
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
    containerLifts,
    searchMode: dataSearchMode,
    searchValue,
    containersData,
    vehicle: { vehicleList },
    truckWeight: { truckWeightList: truckWeightListData },
    searchPolygon,
    selectedTruckWeightDetail
  } = useSelector((state) => state.mapReducer);


  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyCV5mF-zT8IYNoloaQLUEUpIYJd908SCgU'
  });


  const { selectedWorkplanCountainers } = useSelector(
    (state) => state.workplanReducer
  );

  return (
    <Card
    >
     

      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onZoomChanged={handleZoomChanged}
          key={polygons}

        >
          {mapLoading && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: '#fff',
                zIndex: 999,
                background: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <CircularProgress />
            </Box>
          )}

          {searchMode ? (
            <>
              {allMarkers &&
                allMarkers.map((mark, i) => (
                  <CustomMarker1
                    key={mark['EVENT_ID']}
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
                    fillColor: '#E4E3E1',
                    strokeColor: '#228B22',
                    strokeWeight: 1
                  }}
                />
              )}
              {containersList &&
                containersList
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
            </>
          ) : (
            <>
             

       
              { (
                <MarkerClusterer
                  minimumClusterSize={5}
                  gridSize={80}
                  maxZoom={30}
                  zoomOnClick={true}
                  onUnmount={(clusterer) => clusterer.clearMarkers()}
                >
                  {/* Child components, such as markers, info windows, etc. */}
                  {(clusterer) =>
                    containerPins &&
                    containersMarkerList &&
                    containersMarkerList
                      ?.filter((el) => el?.show)
                      .map((mark) => {
                        return (
                          <ContainerMarker
                            clusterer={
                            
                              clusterer
                            }
                            lat={mark?.latitude}
                            lng={mark?.longitude}
                            data={mark}
                            handleClickContainer={handleClickContainer}
                            containerAllDetails={containerAllDetails}
                            selectedContainer={selectedContainer}
                            workplanList={workplanList}
                            handleSaveExecuteNow={handleSaveExecuteNow}
                            handleSaveExecuteNext={handleSaveExecuteNext}
                           
                          />
                        );
                      })
                  }
                </MarkerClusterer>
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
export default React.memo(ContainerMap)
