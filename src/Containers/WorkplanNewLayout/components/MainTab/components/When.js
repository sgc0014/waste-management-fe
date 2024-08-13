import {
  Grow,
  Typography as MuiTypography,
  Paper,
  Popper,
  styled,
  IconButton,
  Button
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from '../../../layout.module.css';
import Calendar from './Calendar';
import ResetButton from './ResetButton';
import Wrapper from './Wrapper';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import charger from '@/assets/images/charger.svg';
import { useLocation, useNavigate } from "react-router-dom";
import { setWorkplanAllFilter } from '@/Redux/Action/workplanAction';
import { useTranslation } from 'react-i18next';


const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '18px'
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'
}));

function When({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  stateDashboardType,
  handleFilter,
  stateSelectedRegion,
  stateSelectedSite,
  stateSelectedCity,
  stateSelectedZone,
  stateSelectedVechile,
  stateSelectedLocation,
  stateSelectedMeasure,
  stateGroupBy,
  stateSelectedContainer,
  stateSelectedContainerMeasures,
  stateSelectedPickup,
  stateVehicleGroup,
  stateContainerGroup
}) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {t:translate} = useTranslation()


  const anchorRef = React.useRef(null);
  const { selectedDate } = useSelector((state) => state.filterReducer);
  const {
    selectedPolicy,
  } = useSelector((state) => state.workplanReducer);


  const getText = () => {
    console.log('stateSelectedDate', selectedDate);
    if (selectedDate?.dateFrom && selectedDate?.dateTo) {
      return `${moment(selectedDate.dateFrom).format('DD/MM/YY')}-${moment(
        selectedDate?.dateTo
      ).format('DD/MM/YY')}`;
    }
    return '';
  };

  const handleShow = () => {
    navigate(`/previewWorkplan/new`)
    dispatch(
      setWorkplanAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedRegion: stateSelectedRegion,
        selectedSite: stateSelectedSite,
        selectedCity: stateSelectedCity,
        selectedZone: stateSelectedZone,
        selectedVechile: stateSelectedVechile,
        selectedLocation: stateSelectedLocation,
        selectedMeasures: stateSelectedMeasure,
        isFlexible: stateIsFlexible,
        isDynamicDate: stateIsDynamicDate,
        group_by: stateGroupBy,
        dashboardType: stateDashboardType,
        selectedContainers: stateSelectedContainer,
        selectedContainerMeasures: stateSelectedContainerMeasures,
        selectPickup: stateSelectedPickup,
        selectedContainerGroup: stateContainerGroup,
        selectedVehicleGroup: stateVehicleGroup,
      })
    );

    dispatch(
      setWorkplanAllFilter({
        previewMode: true,
      })
    );
    setActiveTab(null);
    toggleExpand();
  };
  const handleHide = () => {
    dispatch(
      setWorkplanAllFilter({
        previewMode: false,
      })
    );
    handleReset();
    // toggleExpand()
    setActiveTab(null);
  };

  const Icon = (color = '#7239EA') => {
    return (
      <svg
        width="19"
        height="19"
        viewBox="0 0 19 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask
          id="mask0_49_2718"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="19"
          height="19"
        >
          <rect width="18.8598" height="18.8598" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_49_2718)">
          <path
            d="M12.023 13.1232L8.64397 9.74413V5.50067H10.2156V9.11547L13.1232 12.023L12.023 13.1232ZM2.2395 12.632C2.06924 12.2522 1.93172 11.8593 1.82694 11.4533C1.72217 11.0473 1.65013 10.6347 1.61084 10.2156H3.20214C3.24143 10.4907 3.29709 10.7657 3.36912 11.0407C3.44116 11.3158 3.52956 11.5843 3.63434 11.8462L2.2395 12.632ZM1.61084 8.64397C1.65013 8.22487 1.72217 7.80904 1.82694 7.39648C1.93172 6.98392 2.07579 6.58773 2.25915 6.20792L3.63434 6.99374C3.52956 7.25568 3.44116 7.52417 3.36912 7.79921C3.29709 8.07425 3.24143 8.35584 3.20214 8.64397H1.61084ZM4.85237 15.8343C4.49875 15.5723 4.17132 15.2875 3.87009 14.9797C3.56885 14.6719 3.28727 14.3412 3.02533 13.9876L4.40052 13.2018C4.58388 13.4375 4.77706 13.6569 4.98007 13.8599C5.18307 14.0629 5.40245 14.2561 5.63819 14.4394L4.85237 15.8343ZM4.42016 5.63819L3.02533 4.85237C3.28727 4.49875 3.56885 4.17132 3.87009 3.87009C4.17132 3.56885 4.49875 3.28727 4.85237 3.02533L5.63819 4.42016C5.41554 4.60352 5.20272 4.79671 4.99971 4.99971C4.79671 5.20272 4.60352 5.41554 4.42016 5.63819ZM8.64397 17.2488C8.22487 17.2095 7.80904 17.1374 7.39648 17.0327C6.98392 16.9279 6.58773 16.7838 6.20792 16.6005L6.99374 15.2253C7.25568 15.33 7.52417 15.4184 7.79921 15.4905C8.07425 15.5625 8.35584 15.6182 8.64397 15.6575V17.2488ZM6.99374 3.63434L6.20792 2.25915C6.58773 2.07579 6.98392 1.93172 7.39648 1.82694C7.80904 1.72217 8.22487 1.65013 8.64397 1.61084V3.20214C8.35584 3.24143 8.07425 3.29709 7.79921 3.36912C7.52417 3.44116 7.25568 3.52956 6.99374 3.63434ZM10.2156 17.2488V15.6575C10.5038 15.6182 10.7853 15.5625 11.0604 15.4905C11.3354 15.4184 11.6039 15.33 11.8659 15.2253L12.6517 16.6005C12.2719 16.7838 11.8757 16.9279 11.4631 17.0327C11.0506 17.1374 10.6347 17.2095 10.2156 17.2488ZM11.8659 3.63434C11.6039 3.52956 11.3354 3.44116 11.0604 3.36912C10.7853 3.29709 10.5038 3.24143 10.2156 3.20214V1.61084C10.6347 1.65013 11.0506 1.72217 11.4631 1.82694C11.8757 1.93172 12.2719 2.07579 12.6517 2.25915L11.8659 3.63434ZM14.0072 15.8343L13.2214 14.4394C13.4441 14.2561 13.6569 14.0629 13.8599 13.8599C14.0629 13.6569 14.2561 13.4441 14.4394 13.2214L15.8343 14.0072C15.5723 14.3609 15.2907 14.6916 14.9895 14.9993C14.6883 15.3071 14.3609 15.5854 14.0072 15.8343ZM14.4394 5.63819C14.2561 5.41554 14.0629 5.20272 13.8599 4.99971C13.6569 4.79671 13.4441 4.60352 13.2214 4.42016L14.0072 3.02533C14.3609 3.27417 14.6883 3.54921 14.9895 3.85044C15.2907 4.15167 15.5658 4.4791 15.8146 4.83272L14.4394 5.63819ZM15.6575 8.64397C15.6182 8.35584 15.5625 8.07425 15.4905 7.79921C15.4184 7.52417 15.33 7.25568 15.2253 6.99374L16.6005 6.18827C16.7707 6.58118 16.9115 6.98392 17.0228 7.39648C17.1342 7.80904 17.2095 8.22487 17.2488 8.64397H15.6575ZM16.6005 12.6517L15.2253 11.8659C15.33 11.6039 15.4184 11.3354 15.4905 11.0604C15.5625 10.7853 15.6182 10.5038 15.6575 10.2156H17.2488C17.2095 10.6347 17.1374 11.0506 17.0327 11.4631C16.9279 11.8757 16.7838 12.2719 16.6005 12.6517Z"
            fill={color}
          />
        </g>
      </svg>
    );
  };

  return (
    <div ref={anchorRef}>
    
      <Box
        onClick={() => {

          if(selectedPolicy.length !== 0){
          setActiveTab(activeTab === 'when' ? null : 'when')


          }else{
            setActiveTab('where');

          }
          setTimeout(() => {
            toggleExpand(activeTab ? false : true);
          }, 600);
        }}
        position={'relative'}
        className={clsx(styles.whatBox, {
          [styles.active]: activeTab === 'when'
        })}
        style={{
          width: activeTab ? '246px' : '185px',
          transition: 'all .5s'
        }}
      >
        <Box width={'20px'}>
          {Icon(activeTab !== 'when' ? 'black' : undefined)}
        </Box>

        <Typography1
          sx={{
            color: (theme) =>
              activeTab === 'when' ? theme.palette.primary.main : 'black'
          }}
        >
          {translate('Scheduler')}
        </Typography1>
        {!activeTab ? (
          <IconButton
            onClick={(e)=>{
              e.stopPropagation()
              handleHide(e)} }
            sx={{
              background:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
            }}
          >
            <img src={charger} alt={'charger'} />
          </IconButton>
        ) : (
          <Box>
            <Button
              sx={{
                borderRadius: '40px',
                background:
                  'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
                flexDirection:
                  localStorage.getItem('language') === 'he'
                    ? 'row-reverse'
                    : 'row'
              }}
              variant="contained"
              onClick={(e)=>{
              e.stopPropagation()

              handleShow(e)
              }
                }
            >
              <img src={charger} alt="charger" />
              <Typography variant={'subtitle1'} sx={{ marginLeft: '6px' }}>
                {translate('Show')}
              </Typography>
            </Button>
          </Box>
        )}
      </Box>
      <Wrapper
        placement="bottom"
        expand={activeTab}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={'when'}
      >
        <Box
          component={Paper}
          p={'20px'}
          sx={{ borderRadius: '30px' }}
          width={'860px'}
          boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}

        >
          <Calendar
            handleReset={handleReset}
            stateSelectedDate={stateSelectedDate}
            setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange}
            setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible}
            setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate}
            stateIsDynamicDate={stateIsDynamicDate}
            stateDashboardType={stateDashboardType}
            handleFilter={handleFilter}
              handleShow={handleShow}

          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default When;
