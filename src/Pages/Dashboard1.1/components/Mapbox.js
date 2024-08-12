import ImageIcon from '@mui/icons-material/Image';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import moment from 'moment';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Autocomplete,
  Chip,
  ClickAwayListener,
  Divider,
  FormControl,
  FormLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Tooltip
} from '@mui/material';
import {
  GoogleMap,
  InfoWindow,
  Marker,
  MarkerClusterer,
  Polygon,
  useJsApiLoader
} from '@react-google-maps/api';

import _, { isEmpty } from 'lodash';
import {
  fetchCity,
  fetchMarker,
  filterStart,
  setAllFilter,
  setFilter
} from '../../../Redux/Action/filterAction';
import mapFilterSvg from '../../../assets/images/mapFilter.svg';
import axios1 from '../../../axiosConfig1';
import './custom.css';

// import Test from '../../../assets/images/Marker.png';
import { CircularProgress, IconButton, Popper } from '@mui/material';
import PlacesWithStandaloneSearchBox from './searchBox';
import MapHeader from './MapHeader';
import { useTranslation } from 'react-i18next';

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
  height: '400px'
};

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
  fontSize: '12px',
  lineHeight: '19px'
}));
const Content = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19px'
}));
const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme }) => ({
  background: '#A1A5B7',
  color: '#fff'
}));

const CustomMarker = (props) => {
  const { selectLiftStatusOptions ,workplanMode} = useSelector(
    (state) => state?.filterReducer
  );
  
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const {t:translate} = useTranslation()

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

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
        lat: data?.CONTAINER_LAT,
        lng: data?.CONTAINER_LNG,
        type: data?.CONTAINER_TYPE,
        angle: data?.ANGLE,
        height: data?.HEIGHT,
        alarm: data?.FULL_ALARM ? 'Full' : data?.FIRE_ALARM ? 'Fire' : 'Fall',
        capacity: data?.FULLNESS,

        collected: data?.COLLECTED
          ? translate('Collected')
          : translate('Not Collected'),
        actualWeight: data?.ACTUAL_WEIGHT,
        actualVolume: data?.ACTUAL_VOLUME
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(
       workplanMode ? `/api/container/view_by_wp/events/${id}` : `/api/container/container_over_partition/${id}`,
        {
          params: { preview_bin_lift_status: liftStatus }
        }
      );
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

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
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
              {/* <Avatar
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
              </Avatar> */}
              <table>
                <tr>
                  <th>
                    <StyledTypo>Type</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.type}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Angle</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.angle}</Content>
                  </td>
                </tr>

                <tr>
                  <th>
                    <StyledTypo>Height</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.height}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Alarm</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.alarm}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Capacity</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.capacity ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate('Collected')}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.collected}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Actual Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.actualWeight}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Actual Volume</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.actualVolume}</Content>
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

const CustomTruckWeightMarkerEntrance = (props) => {
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

  const [loading, setLoading] = React.useState(false);

  const handleMouseOver = (e) => {
    setShowInfoWindow(id);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  React.useEffect(() => {
    if (!finalData && (showInfoWindow || selectedMarker === id)) {
      // setLoading(true);
      setFinalData(formatPopupData(mark));
    }
  }, [showInfoWindow, selectedMarker]);

  const formatPopupData = (data) => {
    if (data) {
      return {
        id: data?.TRUCK_WEIGHT_REPORT_ID,
        sensorWeightId: data?.SENSOR_WEIGHT_ID,
        gpsId: data?.GPS_ID,
        truckEntranceLat: data?.lat,
        truckEntranceLng: data?.lng,

        entranceNetWeight: `${data?.ENTRANCE_NET_WEIGHT ?? '-'} ${
          data?.ENTRANCE_WEIGHT_UNIT
        }`,
        entranceGrossWeight: `${data?.ENTRANCE_GROSS_WEIGHT ?? '-'} ${
          data?.ENTRANCE_WEIGHT_UNIT
        }`,
        entranceWeightDate: data?.ENTRANCE_WEIGHT_DATE,
        entranceTimeStamp: data?.ENTRANCE_WEIGHT_TIMESTAMP
          ? moment.unix(data?.ENTRANCE_WEIGHT_TIMESTAMP).format('LLL')
          : '-'
      };
    }
    return null;
  };

  const svg = `
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M9.9677 17.4277H9.96729V19.745H9.9677V17.4277Z" fill="#909328"/>
  <path d="M23.2023 13.0596L27.1439 19.7454H9.96582L20.6864 17.4298H20.719V6.04297H27.1439L26.9902 6.31314L23.2023 13.0596Z" fill="#909328"/>
  <path d="M20.719 3.72266V6.04291H18.3335L20.6538 3.72266H20.719Z" fill="#C0BE62"/>
  <path d="M6.94727 17.4283H9.96736V14.4082L6.94727 17.4283Z" fill="#C0BE62"/>
  <path d="M20.6538 3.72266L18.3335 6.03822V6.04291L13.5114 10.8651L9.96582 14.406V14.4106L6.94672 17.4297H4.29102V3.72266H20.6538Z" fill="#C0BE62"/>
  <path d="M20.6864 17.4286H20.7195V6.04102H18.3348L9.96729 14.4085V17.4286H9.96746H20.6864Z" fill="#C0BE62"/>
  <path d="M9.96777 17.4277V19.745L20.6867 17.4277H9.96777Z" fill="#597E65"/>
  <path d="M4.29113 18.6084V24.6699H2.76758V20.1319L4.29113 18.6084Z" fill="#F1EBE1"/>
  <path d="M2.77686 25.2197H3.03777C2.94924 25.2197 2.86539 25.2337 2.78154 25.2477C2.78154 25.2384 2.78154 25.229 2.77686 25.2197Z" fill="#F1EBE1"/>
  <path d="M4.28191 25.2197C4.28191 25.229 4.28191 25.2384 4.27729 25.2477C4.19807 25.2337 4.10953 25.2197 4.021 25.2197H4.28191Z" fill="#F1EBE1"/>
  <path d="M4.29113 1.74674V18.608L2.76758 20.1269V1.74674C2.76758 1.33207 3.11234 0.987305 3.5317 0.987305C3.73672 0.987305 3.91842 1.06652 4.05354 1.19695C4.2026 1.33676 4.29113 1.5324 4.29113 1.74674Z" fill="#F1EBE1"/>
  <path d="M7.05855 29.031V30.0001H0V29.031C0 28.1458 0.726797 27.4189 1.61672 27.4189H2.23641C2.45068 27.6053 2.73029 27.7171 3.03773 27.7171H4.02082C4.32832 27.7171 4.60787 27.6053 4.82689 27.4189H5.44189C6.33176 27.4189 7.05855 28.1458 7.05855 29.031Z" fill="#F1EBE1"/>
  <path d="M5.26006 26.464V26.478C5.26006 26.7016 5.19947 26.916 5.09236 27.0977H1.96609C1.85893 26.916 1.79834 26.7017 1.79834 26.478V26.464C1.79834 25.8677 2.22232 25.3692 2.78143 25.248C2.83732 25.6114 3.14945 25.8957 3.53154 25.8957C3.90895 25.8957 4.22107 25.6115 4.27703 25.248C4.84076 25.3692 5.26006 25.8677 5.26006 26.464Z" fill="#F1EBE1"/>
  <path d="M3.03746 25.2217C2.94951 25.2217 2.86373 25.2313 2.78076 25.2489C2.83689 25.613 3.15072 25.895 3.52988 25.895C3.90904 25.895 4.22293 25.613 4.279 25.2489C4.19609 25.2313 4.11031 25.2217 4.02236 25.2217H3.03746Z" fill="#F1EBE1"/>
  <path d="M4.02232 27.7157C4.32795 27.7157 4.60809 27.603 4.82488 27.418H2.23486C2.4516 27.603 2.7318 27.7157 3.03742 27.7157H4.02232Z" fill="#F1EBE1"/>
  <path opacity="0.2" d="M4.29053 25.2224V25.1357C4.29047 25.1654 4.28508 25.1936 4.28174 25.2224H4.29053Z" fill="#040000"/>
  <path opacity="0.2" d="M2.77689 25.2196H2.76758V25.1357C2.76758 25.1637 2.77689 25.1916 2.77689 25.2196Z" fill="#040000"/>
  <path d="M4.29113 24.6699V25.1359C4.29113 25.1638 4.28645 25.1918 4.28182 25.2197H2.77689C2.77689 25.1918 2.76758 25.1638 2.76758 25.1359V24.6699H4.29113Z" fill="#F1EBE1"/>
  <path opacity="0.2" d="M4.29113 24.6699V25.1359C4.29113 25.1638 4.28645 25.1918 4.28182 25.2197H2.77689C2.77689 25.1918 2.76758 25.1638 2.76758 25.1359V24.6699H4.29113Z" fill="#040000"/>
  <path opacity="0.2" d="M2.23656 27.4191H1.79395V27.0977H1.96633C2.04086 27.2188 2.12939 27.3259 2.23656 27.4191Z" fill="#040000"/>
  <path opacity="0.2" d="M4.8252 27.4186H5.26412V27.0986H5.0925C5.0216 27.2197 4.93131 27.328 4.8252 27.4186Z" fill="#040000"/>
  <path d="M2.23514 27.4186H4.82516C4.93133 27.3279 5.02162 27.2197 5.09246 27.0986H1.96777C2.03867 27.2197 2.12896 27.328 2.23514 27.4186Z" fill="#F1EBE1"/>
  <path opacity="0.2" d="M2.23514 27.4186H4.82516C4.93133 27.3279 5.02162 27.2197 5.09246 27.0986H1.96777C2.03867 27.2197 2.12896 27.328 2.23514 27.4186Z" fill="#040000"/>
  <path opacity="0.1" d="M20.6539 3.72285L18.3337 6.03842V6.04311L13.5114 10.8653L9.96588 14.4108L6.94678 17.4299H4.29113V20.0856L2.76758 21.6044V3.22434C2.76758 3.20107 2.76758 3.18244 2.77227 3.15912C2.77695 3.10322 2.78627 3.05195 2.8049 3.00068C2.89807 2.69318 3.19162 2.46484 3.5317 2.46484C3.87184 2.46484 4.1607 2.69318 4.25387 3.00068C4.2725 3.05195 4.28182 3.10322 4.2865 3.15443C4.29119 3.1777 4.29119 3.20102 4.29119 3.22428V3.72279L20.6539 3.72285Z" fill="white"/>
  <path d="M4.29113 3.02334V3.14914L4.28645 3.15383C4.0768 3.34953 3.81588 3.47064 3.5317 3.47064C3.24283 3.47064 2.98191 3.34947 2.77227 3.15852L2.76758 3.15383V3.02334C2.76758 3.00939 2.76758 3.00008 2.77227 2.98607C2.78627 2.49688 3.12172 2.10547 3.5317 2.10547C3.94168 2.10547 4.2725 2.49688 4.28645 2.98613C4.29113 3.00008 4.29113 3.00939 4.29113 3.02334Z" fill="#CCBDA9"/>
  <path d="M5.12047 1.58877C5.12047 2.18977 4.78502 2.7116 4.29113 2.98184C4.29113 2.98652 4.29113 2.98652 4.28645 2.98652C4.27713 2.99115 4.26781 2.99584 4.25381 3.00047C4.03953 3.11695 3.79256 3.17754 3.53164 3.17754C3.27072 3.17754 3.02381 3.11695 2.80484 3.00047C2.79553 2.99578 2.78621 2.99115 2.77221 2.98652C2.77221 2.98652 2.77221 2.98652 2.76752 2.98184C2.66504 2.92594 2.56719 2.85604 2.47865 2.77219C2.14789 2.48801 1.94287 2.05934 1.94287 1.58877C1.94293 0.708223 2.65109 0 3.5317 0C4.28645 0 4.92008 0.526465 5.07852 1.23469C5.10646 1.34648 5.12047 1.46766 5.12047 1.58877Z" fill="#F1EBE1"/>
  </svg>
    `;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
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
              <table>
                {/* <tr>
                  <th>
                    <StyledTypo>ID</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.id}</Content>
                  </td>
                </tr> */}
                <tr>
                  <th>
                    <StyledTypo>Sensor Weight Id</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.sensorWeightId}</Content>
                  </td>
                </tr>

                <tr>
                  <th>
                    <StyledTypo>GPS Id</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.gpsId}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Entrance Net Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.entranceNetWeight}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Entrance Gross Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.entranceGrossWeight ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Entrance Weight Date</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.entranceWeightDate}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Entrance Timestamp</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.entranceTimeStamp}</Content>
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
const CustomTruckWeightMarkerExit = (props) => {
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

  const [loading, setLoading] = React.useState(false);

  const handleMouseOver = (e) => {
    setShowInfoWindow(id);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  React.useEffect(() => {
    if (!finalData && (showInfoWindow || selectedMarker === id)) {
      // setLoading(true);
      setFinalData(formatPopupData(mark));
    }
  }, [showInfoWindow, selectedMarker]);

  const formatPopupData = (data) => {
    if (data) {
      return {
        id: data?.TRUCK_WEIGHT_REPORT_ID,
        sensorWeightId: data?.SENSOR_WEIGHT_ID,
        gpsId: data?.GPS_ID,
        truckExitLat: data?.lat,
        truckExitLng: data?.lng,
        exitGrossWeight: `${data?.EXIT_GROSS_WEIGHT ?? '-'} ${
          data?.EXIT_WEIGHT_UNIT
        }`,
        exitNetWeight: `${data?.EXIT_NET_WEIGHT ?? '-'} ${
          data?.EXIT_WEIGHT_UNIT
        }`,
        exitWeightDate: data?.EXIT_WEIGHT_DATE,
        exitTimeStamp: data?.EXIT_WEIGHT_TIMESTAMP
          ? moment.unix(data?.EXIT_WEIGHT_TIMESTAMP).format('LLL')
          : '-'
      };
    }
    return null;
  };

  const svg = `
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20.0322 17.4277H20.0326V19.745H20.0322V17.4277Z" fill="#813030"/>
  <path d="M6.79768 13.0596L2.85608 19.7454H20.0342L9.31357 17.4298H9.281V6.04297H2.85608L3.00982 6.31314L6.79768 13.0596Z" fill="#813030"/>
  <path d="M9.28091 3.72266V6.04291H11.6664L9.34613 3.72266H9.28091Z" fill="#BC4240"/>
  <path d="M23.0527 17.4283H20.0326V14.4082L23.0527 17.4283Z" fill="#BC4240"/>
  <path d="M9.34621 3.72266L11.6665 6.03822V6.04291L16.4886 10.8651L20.0342 14.406V14.4106L23.0533 17.4297H25.709V3.72266H9.34621Z" fill="#BC4240"/>
  <path d="M9.31351 17.4286H9.2804V6.04102H11.6651L20.0326 14.4085V17.4286H20.0324H9.31351Z" fill="#BC4240"/>
  <path d="M20.0325 17.4277V19.745L9.31356 17.4277H20.0325Z" fill="#66302F"/>
  <path d="M25.709 18.6084V24.6699H27.2325V20.1319L25.709 18.6084Z" fill="#EFDCC0"/>
  <path d="M27.2231 25.2197H26.9622C27.0508 25.2197 27.1346 25.2337 27.2185 25.2477C27.2185 25.2384 27.2185 25.229 27.2231 25.2197Z" fill="#EFDCC0"/>
  <path d="M25.7182 25.2197C25.7182 25.229 25.7182 25.2384 25.7228 25.2477C25.8021 25.2337 25.8906 25.2197 25.9791 25.2197H25.7182Z" fill="#EFDCC0"/>
  <path d="M25.709 1.74674V18.608L27.2325 20.1269V1.74674C27.2325 1.33207 26.8878 0.987305 26.4684 0.987305C26.2634 0.987305 26.0817 1.06652 25.9466 1.19695C25.7975 1.33676 25.709 1.5324 25.709 1.74674Z" fill="#EFDCC0"/>
  <path d="M22.9414 29.031V30.0001H30V29.031C30 28.1458 29.2732 27.4189 28.3833 27.4189H27.7636C27.5493 27.6053 27.2697 27.7171 26.9623 27.7171H25.9792C25.6717 27.7171 25.3921 27.6053 25.1731 27.4189H24.5581C23.6682 27.4189 22.9414 28.1458 22.9414 29.031Z" fill="#EFDCC0"/>
  <path d="M24.7398 26.464V26.478C24.7398 26.7016 24.8004 26.916 24.9075 27.0977H28.0338C28.141 26.916 28.2015 26.7017 28.2015 26.478V26.464C28.2015 25.8677 27.7776 25.3692 27.2185 25.248C27.1626 25.6114 26.8504 25.8957 26.4683 25.8957C26.0909 25.8957 25.7788 25.6115 25.7228 25.248C25.1591 25.3692 24.7398 25.8677 24.7398 26.464Z" fill="#EFDCC0"/>
  <path d="M26.9624 25.2217C27.0504 25.2217 27.1361 25.2313 27.2191 25.2489C27.163 25.613 26.8492 25.895 26.47 25.895C26.0908 25.895 25.7769 25.613 25.7209 25.2489C25.8038 25.2313 25.8896 25.2217 25.9775 25.2217H26.9624Z" fill="#EFDCC0"/>
  <path d="M25.9774 27.7157C25.6718 27.7157 25.3917 27.603 25.1749 27.418H27.7649C27.5482 27.603 27.268 27.7157 26.9623 27.7157H25.9774Z" fill="#EFDCC0"/>
  <path opacity="0.2" d="M25.7092 25.2224V25.1357C25.7093 25.1654 25.7147 25.1936 25.718 25.2224H25.7092Z" fill="#040000"/>
  <path opacity="0.2" d="M27.2232 25.2196H27.2325V25.1357C27.2325 25.1637 27.2232 25.1916 27.2232 25.2196Z" fill="#040000"/>
  <path d="M25.709 24.6699V25.1359C25.709 25.1638 25.7137 25.1918 25.7183 25.2197H27.2232C27.2232 25.1918 27.2325 25.1638 27.2325 25.1359V24.6699H25.709Z" fill="#EFDCC0"/>
  <path opacity="0.2" d="M25.709 24.6699V25.1359C25.709 25.1638 25.7137 25.1918 25.7183 25.2197H27.2232C27.2232 25.1918 27.2325 25.1638 27.2325 25.1359V24.6699H25.709Z" fill="#040000"/>
  <path opacity="0.2" d="M27.7636 27.4191H28.2062V27.0977H28.0338C27.9593 27.2188 27.8707 27.3259 27.7636 27.4191Z" fill="#040000"/>
  <path opacity="0.2" d="M25.1749 27.4186H24.736V27.0986H24.9076C24.9785 27.2197 25.0688 27.328 25.1749 27.4186Z" fill="#040000"/>
  <path d="M27.765 27.4186H25.175C25.0688 27.3279 24.9785 27.2197 24.9077 27.0986H28.0323C27.9615 27.2197 27.8712 27.328 27.765 27.4186Z" fill="#EFDCC0"/>
  <path opacity="0.2" d="M27.765 27.4186H25.175C25.0688 27.3279 24.9785 27.2197 24.9077 27.0986H28.0323C27.9615 27.2197 27.8712 27.328 27.765 27.4186Z" fill="#040000"/>
  <path opacity="0.1" d="M9.34621 3.72285L11.6665 6.03842V6.04311L16.4887 10.8653L20.0342 14.4108L23.0533 17.4299H25.709V20.0856L27.2325 21.6044V3.22434C27.2325 3.20107 27.2325 3.18244 27.2279 3.15912C27.2232 3.10322 27.2139 3.05195 27.1952 3.00068C27.1021 2.69318 26.8085 2.46484 26.4684 2.46484C26.1283 2.46484 25.8394 2.69318 25.7463 3.00068C25.7276 3.05195 25.7183 3.10322 25.7136 3.15443C25.7089 3.1777 25.7089 3.20102 25.7089 3.22428V3.72279L9.34621 3.72285Z" fill="white"/>
  <path d="M25.709 3.02334V3.14914L25.7137 3.15383C25.9233 3.34953 26.1842 3.47064 26.4684 3.47064C26.7573 3.47064 27.0182 3.34947 27.2279 3.15852L27.2325 3.15383V3.02334C27.2325 3.00939 27.2325 3.00008 27.2279 2.98607C27.2139 2.49688 26.8784 2.10547 26.4684 2.10547C26.0584 2.10547 25.7276 2.49688 25.7137 2.98613C25.709 3.00008 25.709 3.00939 25.709 3.02334Z" fill="#CCBDA9"/>
  <path d="M24.8797 1.58877C24.8797 2.18977 25.2151 2.7116 25.709 2.98184C25.709 2.98652 25.709 2.98652 25.7137 2.98652C25.723 2.99115 25.7323 2.99584 25.7463 3.00047C25.9606 3.11695 26.2076 3.17754 26.4685 3.17754C26.7294 3.17754 26.9763 3.11695 27.1953 3.00047C27.2046 2.99578 27.2139 2.99115 27.2279 2.98652C27.2279 2.98652 27.2279 2.98652 27.2326 2.98184C27.3351 2.92594 27.4329 2.85604 27.5215 2.77219C27.8522 2.48801 28.0573 2.05934 28.0573 1.58877C28.0572 0.708223 27.349 0 26.4684 0C25.7137 0 25.08 0.526465 24.9216 1.23469C24.8937 1.34648 24.8797 1.46766 24.8797 1.58877Z" fill="#EFDCC0"/>
  </svg>
    `;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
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
              <table>
                {/* <tr>
                  <th>
                    <StyledTypo>ID</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.id}</Content>
                  </td>
                </tr> */}
                <tr>
                  <th>
                    <StyledTypo>Sensor Weight Id</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.sensorWeightId}</Content>
                  </td>
                </tr>

                <tr>
                  <th>
                    <StyledTypo>GPS Id</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.gpsId}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Exit Net Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.exitNetWeight}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Exit Gross Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.exitGrossWeight ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Exit Weight Date</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.exitWeightDate}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Exit Timestamp</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.exitTimeStamp}</Content>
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

const PlateMarker = (props) => {
  const { selectLiftStatusOptions } = useSelector(
    (state) => state?.filterReducer
  );
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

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

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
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
                      {moment(finalData?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('hh:mm:ss')}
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
                    <Content>{finalData?.capcity ?? '-'}</Content>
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
const Input3Marker = (props) => {
  const { selectLiftStatusOptions } = useSelector(
    (state) => state?.filterReducer
  );
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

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

        img_url: data?.PREVIEW_PIC_URL,
        serial: data?.SERIAL
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/input3/preview_input3/${id}`, {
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

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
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
                      {moment(finalData?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('hh:mm:ss')}
                    </Content>
                  </td>
                </tr>
               
                <tr>
                  <th>
                    <StyledTypo>Serial No</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.serial ?? '-'}</Content>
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
const Input4Marker = (props) => {
  const { selectLiftStatusOptions } = useSelector(
    (state) => state?.filterReducer
  );
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } =
    props;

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

        img_url: data?.PREVIEW_PIC_URL,
        serial: data?.SERIAL
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/input4/preview_input4/${id}`, {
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

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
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
                      {moment(finalData?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('hh:mm:ss')}
                    </Content>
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

const CityMarker = (props) => {
  const { lat, lng, data, handleClick } = props;
  const svg = `
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 1.19922C29.5301 1.19922 34.0601 3.25853 37.3547 6.5531C40.6492 10.2595 42.7083 14.3776 42.7083 19.3195C42.7083 24.2613 40.6492 29.6149 37.3547 32.9095L25 45.6761L12.6454 32.9095C9.3508 29.6149 7.29175 24.6731 7.29175 19.3195C7.29175 14.3776 8.93898 10.2595 12.6454 6.5531C15.9399 3.25853 20.47 1.19922 25 1.19922Z" fill="#EF5411"/>
  <path d="M25 36.4584C33.9169 36.4584 41.1457 29.2297 41.1457 20.3127C41.1457 11.3957 33.9169 4.16699 25 4.16699C16.083 4.16699 8.85425 11.3957 8.85425 20.3127C8.85425 29.2297 16.083 36.4584 25 36.4584Z" fill="white"/>
  <text x="12" y="22" fill="red" font-size="12" alignment-baseline="middle">${
    data?.TOTAL_LIFTS ?? data?.TOTAL_CONTAINERS ?? data?.VALUE
  }</text>
  </svg>`;
  return (
    <Marker
      position={{ lat, lng }}
      onClick={() => {
        handleClick(data);
      }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
        fillColor: '#EB00FF'
      }}
    ></Marker>
  );
};
export default function MapBox() {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = React.useState(false);
  const [cityMode, setCityMode] = React.useState(true);
  const [firstLoading, setFirstLoading] = React.useState(false);
  const [showPolygon, setShowPolygon] = React.useState(false);

  const [zoom, setZoom] = React.useState(6);
  const [center, setCenter] = React.useState({
    lat: 32.0879994,
    lng: 34.7622266
  });
  const [allMarkers, setAllMarkers] = React.useState([]);
  const [allEntranceMarkers, setAllEntranceMarkers] = React.useState([]);
  const [allExitMarkers, setAllExitMarkers] = React.useState([]);
  const [selectedMarker, setSelectedMarker] = React.useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyCV5mF-zT8IYNoloaQLUEUpIYJd908SCgU'
  });
  const {
    stateMarkers,
    loading,
    cityPolygon,
    selectedCity,
    selectedSite,
    selectedRegion,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    mapLoading,
    dashboardType,
    selectedContainerMeasures,
    containerMapResponse,
    zonePloygons,
    truckWeightEntranceMarker,
    truckWeightExitMarker
  } = useSelector((state) => state.filterReducer);

  React.useEffect(() => {
    if (zoom < 10) {
      setAllMarkers(stateCluster);
      setCityMode(true);
      setSelectedMarker(null);
    }
  }, [zoom]);
  React.useEffect(() => {
    setAllMarkers(stateCluster);
    setCityMode(true);
  }, [stateCluster]);
  React.useEffect(() => {
    if (dashboardType === 'weightDisposal') {
      setAllEntranceMarkers(truckWeightEntranceMarker ?? []);
      setAllExitMarkers(truckWeightExitMarker ?? []);
      setCityMode(false);
    }
  }, [truckWeightEntranceMarker, truckWeightExitMarker, dashboardType]);

  const [map, setMap] = React.useState(null);

  const onLoad = (map) => {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    // const bounds = new window.google.maps.LatLngBounds();

    // markers.forEach((pos) => {
    //   bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng))
    // })

    // map.fitBounds(bounds);
    // setMap(map);

    // const bounds = new window.google.maps.LatLngBounds(center);
    // map.fitBounds(bounds);

    setMap(map);
  };

  React.useEffect(() => {
    if (isLoaded && map !== null && !loading) {
      const bounds = new window.google.maps.LatLngBounds();

      if (stateCluster.length) {
        //only use bound for first time loading to avoid too much zoom in one marker
        if (firstLoading) {
          setZoom(7);
          setCenter({
            lat: 32.0879994,
            lng: 34.7622266
          });
        } else {
          stateCluster.forEach((pos) => {
            bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
          });
          map.fitBounds(bounds);
          setFirstLoading(true);
        }
      }
    }
  }, [isLoaded, map, stateCluster, loading]);

  const onUnmount = (map) => {
    setMap(null);
  };
  function handleZoomChanged(e) {
    setZoom(this.getZoom());
  }

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const onClickMarker = (e) => {};

  /* polygon */
  // const paths = [
  //   { lat: 25.774, lng: -80.19 },
  //   { lat: 18.466, lng: -66.118 },
  //   { lat: 32.321, lng: -64.757 },
  //   { lat: 25.774, lng: -80.19 }
  // ]

  // const options = {
  //   fillColor: "lightblue",
  //   fillOpacity: 1,
  //   strokeColor: "red",
  //   strokeOpacity: 1,
  //   strokeWeight: 2,
  //   clickable: false,
  //   draggable: false,
  //   editable: false,
  //   geodesic: false,
  //   zIndex: 1
  // }

  const polygons =
    !loading && (!!selectedCity.length || showPolygon)
      ? cityPolygon?.map((el) => {
          if (el?.geojson?.type === 'MultiPolygon') {
            let coordinates = el?.geojson?.coordinates.flat();
            let coordArr = [];
            let collection = [];
            collection = coordinates.map((polygon) =>
              polygon.map((ring) => ({
                lat: ring[1],
                lng: ring[0]
              }))
            );
            return {
              type: 'multi',
              data: collection
            };
          }
          let coordinates = el?.geojson?.coordinates[0] ?? [];
          let coordArr = [];
          if (el?.geojson) {
            if (!!coordinates.length) {
              coordinates.map((coordinate) =>
                coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
              );
            }
          } else {
            let coordinates = el?.geojson?.coordinates[0] ?? [];
            let coordArr = [];
            if (el?.geojson) {
              if (!!coordinates.length) {
                coordinates.map((coordinate) =>
                  coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
                );
              }
            } else {
              coordArr = el?.CITY_POLYGON;
            }
            return coordArr;
          }
          return {
            type: 'single',
            data: coordArr
          };
        })
      : [];
  console.log(';zonePloygons', zonePloygons);
  const zonePolygonsList =
    !loading && (!!selectedZone.length || showPolygon)
      ? zonePloygons?.map((el) => {
          if (el?.geometry?.type === 'MultiPolygon') {
            let coordinates = el?.geometry?.coordinates.flat();
            let coordArr = [];
            let collection = [];
            collection = coordinates.map((polygon) =>
              polygon.map((ring) => ({
                lat: ring[1],
                lng: ring[0]
              }))
            );
            return {
              type: 'multi',
              data: collection
            };
          }
          let coordinates = el?.geometry?.coordinates[0] ?? [];
          let coordArr = [];
          if (el?.geometry) {
            if (!!coordinates.length) {
              coordinates.map((coordinate) =>
                coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
              );
            }
          } else {
            let coordinates = el?.geometry?.coordinates[0] ?? [];
            let coordArr = [];
            if (el?.geometry) {
              if (!!coordinates.length) {
                coordinates.map((coordinate) =>
                  coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
                );
              }
            } else {
              coordArr = el?.CITY_POLYGON;
            }
            return coordArr;
          }
          return {
            type: 'single',
            data: coordArr
          };
        })
      : [];
  console.log('polygons', polygons);
  const handleCityClick = (city) => {
    // setCenter({
    //   lat: Number(city?.lat),
    //   lng: Number(city?.lng)
    // });

    dispatch(
      fetchMarker(city, (data, city) => {
        console.log('data', data);
        setAllMarkers(data);
        setCityMode(false);
        const bounds = new window.google.maps.LatLngBounds();

        if (data.length) {
          if (city?.LABEL !== 'unknown') {
            data.slice(0, 1000).forEach((pos) => {
              bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
            });
            map.fitBounds(bounds);
            setZoom(10);
          } else {
            data.slice(0, 1).forEach((pos) => {
              bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
            });
            map.fitBounds(bounds);
            setZoom(10);
          }
        }
      })
    );
  };
  

  return (
    <Card>
      <MapHeader />

      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onZoomChanged={handleZoomChanged}
        >
          <Box
            bgcolor={'white'}
            display={'flex'}
            justifyContent={'start'}
            p={'10px'}
          >
            {/* <PlacesWithStandaloneSearchBox handleGetCity={handleGetCity} isLoaded={isLoaded} /> */}
          </Box>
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
          {dashboardType !== 'weightDisposal' && cityMode ? (
            allMarkers &&
            allMarkers?.map((mark) => {
              return (
                <CityMarker
                  key={mark['EVENT_ID'] ?? mark['ID'] }
                  lat={mark?.lat}
                  lng={mark?.lng}
                  data={mark}
                  handleClick={handleCityClick}
                />
              );
            })
          ) : dashboardType === 'truck' ? (
            <MarkerClusterer
              minimumClusterSize={50}
              gridSize={80}
              maxZoom={30}
              zoomOnClick={true}
            >
              {/* Child components, such as markers, info windows, etc. */}
              {(clusterer) =>
                allMarkers &&
                allMarkers?.map((mark) => {
                  return (
                    <PlateMarker
                      clusterer={clusterer}
                      key={mark['EVENT_ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID']}
                      // data={
                      //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                      //   )

                      // }
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      mark={mark}
                    />
                  );
                })
              }
            </MarkerClusterer>
          ) : dashboardType === 'input3' ? (
            <MarkerClusterer
              minimumClusterSize={50}
              gridSize={80}
              maxZoom={30}
              zoomOnClick={true}
            >
              {/* Child components, such as markers, info windows, etc. */}
              {(clusterer) =>
                allMarkers &&
                allMarkers?.map((mark) => {
                  return (
                    <Input3Marker
                      clusterer={clusterer}
                      key={mark['EVENT_ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID']}
                      // data={
                      //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                      //   )

                      // }
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      mark={mark}
                    />
                  );
                })
              }
            </MarkerClusterer>
          ): dashboardType === 'input4' ? (
            <MarkerClusterer
              minimumClusterSize={50}
              gridSize={80}
              maxZoom={30}
              zoomOnClick={true}
            >
              {/* Child components, such as markers, info windows, etc. */}
              {(clusterer) =>
                allMarkers &&
                allMarkers?.map((mark) => {
                  return (
                    <Input4Marker
                      clusterer={clusterer}
                      key={mark['EVENT_ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID']}
                      // data={
                      //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                      //   )

                      // }
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      mark={mark}
                    />
                  );
                })
              }
            </MarkerClusterer>
          ) : dashboardType === 'weightDisposal' ? (
            <>
              <MarkerClusterer
                minimumClusterSize={50}
                gridSize={80}
                maxZoom={30}
                zoomOnClick={true}
              >
                {(clusterer) =>
                  allEntranceMarkers &&
                  allEntranceMarkers?.map((mark) => {
                    return (
                      <CustomTruckWeightMarkerEntrance
                        clusterer={clusterer}
                        key={mark['TRUCK_WEIGHT_REPORT_ID'] + ' entrance'}
                        lat={mark?.lat}
                        lng={mark?.lng}
                        onClick={onClickMarker}
                        id={mark['TRUCK_WEIGHT_REPORT_ID'] + ' entrance'}
                        // data={
                        //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                        //   )

                        // }
                        selectedMarker={selectedMarker}
                        setSelectedMarker={setSelectedMarker}
                        mark={mark}
                      />
                    );
                  })
                }
              </MarkerClusterer>
              <MarkerClusterer
                minimumClusterSize={50}
                gridSize={80}
                maxZoom={30}
                zoomOnClick={true}
              >
                {(clusterer) =>
                  allExitMarkers &&
                  allExitMarkers?.map((mark) => {
                    return (
                      <CustomTruckWeightMarkerExit
                        clusterer={clusterer}
                        key={mark['TRUCK_WEIGHT_REPORT_ID'] + ' exit'}
                        lat={mark?.lat}
                        lng={mark?.lng}
                        onClick={onClickMarker}
                        id={mark['TRUCK_WEIGHT_REPORT_ID'] + ' exit'}
                        selectedMarker={selectedMarker}
                        setSelectedMarker={setSelectedMarker}
                        mark={mark}
                      />
                    );
                  })
                }
              </MarkerClusterer>
            </>
          ) : (
            <MarkerClusterer
              minimumClusterSize={50}
              gridSize={80}
              maxZoom={30}
              zoomOnClick={true}
            >
              {/* Child components, such as markers, info windows, etc. */}
              {(clusterer) =>
                allMarkers &&
                allMarkers?.map((mark) => {
                  return (
                    <CustomMarker
                      clusterer={clusterer}
                      key={mark['EVENT_ID'] ?? mark['ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID'] ?? mark['ID']}
                      // data={
                      //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                      //   )

                      // }
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      mark={mark}
                    />
                  );
                })
              }
            </MarkerClusterer>
          )}
          {/* polygons is the collecteion of city polygons. city may have multipolygon which is nested multiple polygons */}
          {polygons &&
            !!polygons.length &&
            polygons.map((polygon) =>
              polygon?.type === 'multi' ? (
                polygon?.data?.map((poly) => (
                  <Polygon
                    paths={poly}
                    options={{
                      fillColor: '#E4E3E1',
                      strokeColor: '#228B22',
                      strokeWeight: 1
                    }}
                  />
                ))
              ) : (
                <Polygon
                  paths={polygon?.data}
                  options={{
                    fillColor: '#E4E3E1',
                    strokeColor: '#228B22',
                    strokeWeight: 1
                  }}
                />
              )
            )}
          {console.log('zonePolygonsList', zonePolygonsList)}
          {zonePolygonsList &&
            !!zonePolygonsList.length &&
            zonePolygonsList.map((polygon) =>
              polygon?.type === 'multi' ? (
                polygon?.data?.map((poly) => (
                  <Polygon
                    paths={poly}
                    options={{
                      fillColor: '#E4E3E1',
                      strokeColor: '#228B22',
                      strokeWeight: 1
                    }}
                  />
                ))
              ) : (
                <Polygon
                  paths={polygon?.data}
                  options={{
                    fillColor: '#E4E3E1',
                    strokeColor: '#228B22',
                    strokeWeight: 1
                  }}
                />
              )
            )}
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}

export const MapFilter = ({ showPolygon, setShowPolygon, map, setZoom }) => {
  const dispatch = useDispatch();
  const {
    vechiles: options,
    destinations,
    cityData,
    selectedCity
  } = useSelector((state) => state.filterReducer);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedStateCity, setStateSelectedCity] = React.useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = React.useState([]);
  const [personName, setPersonName] = React.useState([]);

  React.useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity);
    } else {
      setStateSelectedCity(selectedStateCity);
    }
  }, [selectedCity]);

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  const handleChange = (value, city = false) => {
    if (!city) {
      setSelectedStateVechile(value);
    } else {
      setStateSelectedCity(value);
    }
  };

  const handleCloseFilter = (event) => {
    if (event.target.localName === 'body') {
      return;
    }
    setAnchorEl(null);
  };

  const handleResetFilter = () => {
    setStateSelectedCity([]);
    setSelectedStateVechile([]);
    setAnchorEl(null);
    dispatch(
      setAllFilter({
        selectedCity: []
      })
    );
    dispatch(filterStart());
  };
  const handleSave = () => {
    // filterState?.destinations
    if (!!selectedStateCity.length) {
      const filteredCity =
        !!selectedStateCity.length && cityData.length
          ? _.filter(cityData, (el) => selectedStateCity.includes(el?.name))
          : [];
      const cityPolygon = !!filteredCity.length
        ? filteredCity.map((data) => data?.city_coordinates)
        : [];

      // const cityLatLng = !!filteredCity.length
      //   ? filteredCity.map((data) => { return { lat: data?.lat, lng: data?.lng } })
      //   : [];

      dispatch(
        setAllFilter({
          selectedCity: selectedStateCity
        })
      );
      dispatch(filterStart());
    } else {
      setShowPolygon(false);
      dispatch(
        setAllFilter({
          selectedCity: []
        })
      );
      dispatch(filterStart());
    }
    setAnchorEl(null);
  };
  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box
        margin={'0 8px 0px auto'}
        width={'34px'}
        id={id}
        height={'34px'}
        borderRadius={'6.14px'}
        bgcolor={'grey2.main'}
      >
        <IconButton disableRipple onClick={handleClick}>
          <img src={mapFilterSvg} alt={'map'} />
        </IconButton>
        <Popper id={id} open={open} anchorEl={anchorEl}>
          <Card>
            <CardContent>
              <Box>
                <Typography sx={{ p: 2 }}>Filter Options</Typography>
                <Divider />

                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    <Typography paddingBottom={'6px'} fontSize={'14px'}>
                      {'Select Cities Polygons'}
                    </Typography>
                  </FormLabel>
                  <Autocomplete
                    multiple
                    fullWidth
                    options={destinations}
                    autoHighlight
                    getOptionLabel={(option) => option}
                    value={selectedStateCity}
                    onChange={(e, value) => {
                      handleChange(value, true);
                    }}
                    sx={{
                      background: '#F5F8FA',
                      boxShadow: 'none',
                      '.MuiOutlinedInput-notchedOutline': { border: 0 }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        inputProps={{
                          ...params.inputProps,
                          placeholder: 'Cities Polygons'
                        }}
                      />
                    )}
                  />
                </FormControl>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
                <Box sx={{ flexGrow: 1 }} />
                <Button
                  variant="text"
                  size="sm"
                  color="primary"
                  aria-label="Explore Bahamas Islands"
                  sx={{ ml: 'auto' }}
                  onClick={handleResetFilter}
                >
                  Reset
                </Button>
                <Button
                  variant="contained"
                  size="sm"
                  color="primary"
                  aria-label="Explore Bahamas Islands"
                  sx={{ ml: 'auto', fontWeight: 600 }}
                  onClick={handleSave}
                >
                  Apply
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};
