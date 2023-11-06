import {
  Box,
  Button,
  Card,
  Divider,
  FormControlLabel,
  IconButton,
  LinearProgress,
  Popover,
  Typography,
  styled,
  TextField
} from '@mui/material';
import React, { useEffect } from 'react';
import warnStatus from '../../../../assets/images/warnStatus.svg';
import successStatus from '../../../../assets/images/successStatus.svg';
import errorStatus from '../../../../assets/images/errorStatus.svg';
import warningCircle from '../../../../assets/images/warningCircle.svg';
import successCircle from '../../../../assets/images/successCircle.svg';
import errorCircle from '../../../../assets/images/errorCircle.svg';
import downloadSvg from '../../../../assets/images/download.svg';
import arrow1Svg from '../../../../assets/images/arrow1.svg';
import calendar1Svg from '../../../../assets/images/calendar1.svg';
import calendar2Svg from '../../../../assets/images/calendar2.svg';
import prevResult from '../../../../assets/images/prevResult.svg';
import clock2Svg from '../../../../assets/images/clock2.svg';
import clock3Svg from '../../../../assets/images/clock3.svg';
import flag1Svg from '../../../../assets/images/flag1.svg';
import location1Svg from '../../../../assets/images/location1.svg';
import person1Svg from '../../../../assets/images/person1.svg';
import emailLightSvg from '../../../../assets/images/emailLight.svg';
import emailFilledSvg from '../../../../assets/images/email-filled.svg';
import printDarkSvg from '../../../../assets/images/printDark.svg';
import printLightSvg from '../../../../assets/images/printer.svg';
import excelDarkSvg from '../../../../assets/images/excelDark.svg';
import excelLightSvg from '../../../../assets/images/file-excel.svg';

import actSvg from '../../../../assets/images/act.svg';
import estSvg from '../../../../assets/images/est.svg';

import { ChevronLeft, ChevronRight, FilterAlt } from '@mui/icons-material';
import { StyledCheckbox } from '@/Components/StyledCheckbox';
import { translate } from '@/helpers/common';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getWorkplanType } from '@/Helper';
import moment from 'moment';
import { OutlinedButton } from '@/Components/Buttons';
import {
  exportWorkplanSummary,
  setWorkplanAllFilter
} from '@/Redux/Action/workplanAction';
import { toast } from 'react-toastify';
import axios1, { API } from '../../../../axiosConfig1';
import axios2 from '../../../../axiosConfig';
import PastCalendar from './PastCalendar';

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: 'uppercase',
  fontSize: '14px',
  fontWeight: 600
}));

const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: '14px',
  lineHeight: '19px',
  color: '#7E8299',
  textTransform: 'uppercase'
}));

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: '#B5B5C3'
}));

const StyledBox = styled((props) => {
  const { color, ...other } = props;
  return <Box {...other} />;
})(({ color, theme }) => ({
  padding: '10px',
  fontSize: '12px',
  borderRadius: '6px',

  height: '29px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));

const StyledBox1 = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: 'flex',
  gap: '14px',
  margin: '.4rem 0',
  cursor: 'pointer'
}));

const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: '12px',
  flex: '30%'
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  color: theme.palette.grey12.main,
  flex: '70%'
}));
function WorkplanDetails() {
  const [selectOption, setSelectOption] = React.useState([
    'COLLECTED CONTAINERS',
    'MISSED CONTAINERS',
    'SKIPPED CONTAINERS',
    'UNPLANNED COLLECTED',
    'WORKPLAN DURATION'
  ]);
  const [selectedOption, setSelectedOption] = React.useState([
    'COLLECTED CONTAINERS',
    'MISSED CONTAINERS',
    'SKIPPED CONTAINERS',
    'UNPLANNED COLLECTED',
    'WORKPLAN DURATION'
  ]);
  const [isAllSelected, setIsAllSelected] = React.useState(true);

  const [completedDetailsMode, setCompletedDetailsMode] = React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [email, setEmail] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (e) => {
    if (e.target.checked) {
      setSelectedOption([...selectedOption, e.target.value]);
    } else {
      setSelectedOption(selectedOption.filter((el) => el !== e.target.value));
    }
  };
  const handleSelectAll = (e) => {
    // console.log("handleSelectAll", e.target);
    setIsAllSelected(!isAllSelected);
    if (isAllSelected) {
      setSelectedOption(selectOption);
    } else {
      setSelectedOption([]);
    }
  };

  const {
    activeWorkplanResult,
    selectedWorkplan,
    selectedWorkplanCountainers,
    workplanType,
    completedDetails,
    currentWpReportDate
  } = useSelector((state) => state.workplanReducer);

  const StyledImg = (url) => {
    return (
      <img
        src={url}
        alt="alt text"
        style={
          localStorage.getItem('language') === 'he'
            ? { marginLeft: '7px' }
            : { marginRight: '7px' }
        }
      />
    );
  };

  console.log('selected', selectedOption);

  useEffect(() => {
    if (completedDetails && completedDetails?.result) {
      setCompletedDetailsMode(true);
    } else {
      setCompletedDetailsMode(false);
    }
  }, [completedDetails]);

  const [exportEl, setExportEl] = React.useState(null);
  const exportOpen = Boolean(exportEl);

  const handleExportClick = (e) => {
    setExportEl(e.currentTarget);
  };
  const handleExportClose = () => {
    setExportEl(null);
  };

  const [exportType, setExportType] = React.useState('email');
  const [pendingTask, setPendingTask] = React.useState(null);

  const dispatch = useDispatch();

  console.log('selectedworkplan', selectedWorkplan);

  const handleSendReport = () => {
    if (email && !!email.length) {
      handleExportClose();
      sendDoc(email, selectedWorkplan ?? activeWorkplanResult);
    } else {
      toast.error('Please enter a valid email.');
    }
  };

  React.useEffect(() => {
    if (pendingTask) {
      toast.info('Please wait preparing your file.');

      getLinkForPending();
    }
  }, [pendingTask]);

  const getLinkForPending = async () => {
    setPendingTask(null);
    window.open(API.slice(0, -1) + pendingTask?.path, '_blank');
  };

  const generateDoc = async (workplan) => {
    handleExportClose();

    if (selectedWorkplan || activeWorkplanResult) {
      const link = document.createElement('a');
      link.target = '_blank';
      link.download = 'report_' + new Date().getTime();

      await axios1
        .post(
          `/api/work_plan/export_work_plan/${workplan?.id}`,
          {
            isHebrew: localStorage.getItem('language') === 'he' ? true : false,
            email: email,
            file_format: 'xls',
            total_containers: selectedWorkplanCountainers.length,
            cities:
              workplan?.cities &&
              workplan?.cities.map((el) => el?.name).join(','),
            zones:
              workplan?.zones &&
              workplan?.zones.map((el) => el?.name).join(','),
            regions:
              workplan?.regions &&
              workplan?.regions.map((el) => el?.name).join(','),
            sites:
              workplan?.sites &&
              workplan?.sites.map((el) => el?.name).join(','),
            drivers:
              workplan?.assigned_drivers &&
              workplan?.assigned_drivers
                .map((el) => `${el?.first_name} ${el?.last_name}`)
                .join(','),
            license_plates:
              workplan?.assigned_vehicles &&
              workplan?.assigned_vehicles
                .map((el) => el?.vehicle_name)
                .join(','),
            work_plan_name: workplan?.name,
            date: currentWpReportDate
          },
          { responseType: 'json' }
        )
        .then((res) => {
          setPendingTask(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      toast.error('Please select one workplan.');
    }
  };
  const sendDoc = async (email, workplan) => {
    handleExportClose();

    if (selectedWorkplan || activeWorkplanResult) {
      await axios1
        .post(
          `/api/work_plan/export_work_plan/${workplan?.id}`,
          {
            isHebrew: localStorage.getItem('language') === 'he' ? true : false,
            email: email,
            file_format: 'xls',
            total_containers: selectedWorkplanCountainers.length,
            cities:
              workplan?.cities &&
              workplan?.cities.map((el) => el?.name).join(','),
            zones:
              workplan?.zones &&
              workplan?.zones.map((el) => el?.name).join(','),
            regions:
              workplan?.regions &&
              workplan?.regions.map((el) => el?.name).join(','),
            sites:
              workplan?.sites &&
              workplan?.sites.map((el) => el?.name).join(','),
            drivers:
              workplan?.assigned_drivers &&
              workplan?.assigned_drivers
                .map((el) => `${el?.first_name} ${el?.last_name}`)
                .join(','),
            license_plates:
              workplan?.assigned_vehicles &&
              workplan?.assigned_vehicles
                .map((el) => el?.vehicle_name)
                .join(','),
            work_plan_name: workplan?.name,
            date: currentWpReportDate
          },
          { responseType: 'json' }
        )
        .then((res) => {
          toast.success('Email sent successfully');
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      toast.error('Please select one workplan.');
    }
  };

  const getLastResult = async () => {
    try {
      const query = {
        date: moment(completedDetails?.latest_workplan_result_date).format(
          'YYYY-MM-DD'
        ),

        workplan_id: selectedWorkplan?.id ?? activeWorkplanResult?.id,

        status: 'ENDED'
      };

      const { data } = await axios2.get(`/workplan/workplan_details/`, {
        params: {
          ...query
        }
      });
      dispatch(
        setWorkplanAllFilter({
          completedDetails:
            data && data?.result.hasOwnProperty('collected_planned_count')
              ? data?.result
              : null,
          activeWorkplanResult: {
            id: activeWorkplanResult?.id,
            name: activeWorkplanResult?.name,
            ...data?.result
          },
          currentWpReportDate: moment(
            completedDetails?.latest_workplan_result_date
          ).format('YYYY-MM-DD')
        })
      );
      setCompletedDetailsMode(true);
    } catch (error) {
      dispatch(
        setWorkplanAllFilter({
          completedDetails: null
        })
      );
    }
  };
  const getPreviousResult = async () => {
    if (completedDetails?.previous_workplan_result_date) {
      try {
        const query = {
          date: moment(completedDetails?.previous_workplan_result_date).format(
            'YYYY-MM-DD'
          ),

          workplan_id: selectedWorkplan?.id ?? activeWorkplanResult?.id,

          status: 'ENDED'
        };
        const { data } = await axios2.get(`/workplan/workplan_details/`, {
          params: {
            ...query
          }
        });
        dispatch(
          setWorkplanAllFilter({
            completedDetails:
              data && data?.result?.hasOwnProperty('collected_planned_count')
                ? data?.result
                : null,
            activeWorkplanResult: {
              id: activeWorkplanResult?.id,
              name: activeWorkplanResult?.name,
              ...data?.result
            },
            currentWpReportDate: moment(
              completedDetails?.previous_workplan_result_date
            ).format('YYYY-MM-DD')
          })
        );
        setCompletedDetailsMode(true);
      } catch (error) {
        dispatch(
          setWorkplanAllFilter({
            completedDetails: null
          })
        );
        setCompletedDetailsMode(false);
      }
    }
  };

  const handleShowWorkplanInfo = () => {
    setCompletedDetailsMode(false);
  };

  const DateComponent = () => {
    return (
      <Box>
        <StyledBox1
          sx={{
            alignItems: 'center'
          }}
          onClick={getPreviousResult}
          disabled={!completedDetails?.previous_workplan_result_date}
        >
          <StyledTypo1 style={{ flex: 'none' }}>
            {StyledImg(prevResult)}
            {translate('Previous Ended Results')}
          </StyledTypo1>{' '}
          <Typography
            sx={{
              fontSize: '12px',
              color: 'primary',
              textDecoration: 'underline'
            }}
          >
            <Link to="#">
              {' '}
              {completedDetails &&
              completedDetails?.previous_workplan_result_date
                ? moment(
                    completedDetails?.previous_workplan_result_date
                  ).format('LLLL')
                : 'No result'}
            </Link>
          </Typography>
          <IconButton>
            <img
              src={arrow1Svg}
              style={
                localStorage.getItem('language') === 'he'
                  ? { transform: 'rotate(180deg)' }
                  : {}
              }
              alt="calendar"
            />
          </IconButton>
        </StyledBox1>
        {currentWpReportDate !==
          moment(completedDetails?.latest_workplan_result_date).format(
            'YYYY-MM-DD'
          ) && (
          <StyledBox1
            sx={{
              alignItems: 'center'
            }}
            onClick={getLastResult}
            disabled={!completedDetails?.latest_workplan_result_date}
          >
            <StyledTypo1 style={{ flex: 'none' }}>
              {StyledImg(clock2Svg)}
              {translate('Latest Ended Results')}
            </StyledTypo1>{' '}
            <Typography
              sx={{
                fontSize: '12px',
                color: 'primary',
                textDecoration: 'underline'
              }}
            >
              <Link to="#">
                {' '}
                {completedDetails &&
                completedDetails?.latest_workplan_result_date
                  ? moment(
                      completedDetails?.latest_workplan_result_date
                    ).format('LLLL')
                  : 'No result'}
              </Link>
            </Typography>
            <IconButton>
              <img
                src={arrow1Svg}
                style={
                  localStorage.getItem('language') === 'he'
                    ? { transform: 'rotate(180deg)' }
                    : {}
                }
                alt="calendar"
              />
            </IconButton>
          </StyledBox1>
        )}

        <PastCalendar />

        {/* <Box sx={{ paddingRight: "2rem" }}>
            <Typography
              sx={{
                fontSize: "22px",
                lineHeight: "27px",
                textAlign: "left",
              }}
            >
              {translate("Select Workplan")}
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                margin: "2rem 0",
              }}
            >
              <WorkplanType bgcolor="#E7F6FD" color="#0EA5E9">
                {translate("Active")} (3)
              </WorkplanType>
              <WorkplanType bgcolor="#E9F8E6" color="#1CB000">
                {translate("Completed")} (3)
              </WorkplanType>
              <WorkplanType bgcolor="#F5EBFA" color="#9B35CB">
                {translate("In Progress")} (3)
              </WorkplanType>
              <WorkplanType bgcolor="#FFF9EE" color="#FFBC51">
                {translate("Inactive")} (3)
              </WorkplanType>
            </Box>
            <Box sx={{ padding: "0rem 2rem 2rem 2rem" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "24px",
                    fontWeight: "900",
                    lineHeight: "29px",
                  }}
                >
                  June 2023
                </Typography>

                <Box>
                  <ChevronLeft />
                  <ChevronRight />
                </Box>
              </Box>
            </Box>
          </Box> */}
      </Box>
    );
  };

  const WPInfo = ({ workplan }) => {
    console.log('workplan', workplan);
    return (
      <>
        {(!workplan || (workplan && workplan?.day_week_month)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(clock3Svg)}
              {translate('Schedule Info')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {console.log('workplan', workplan)}
              {workplan && workplan?.day_week_month
                ? workplan?.day_week_month === 'DAY'
                  ? 'Daily' +
                    ' ' +
                    workplan.schedule_date?.split('T')[1]?.split(':')[0] +
                    ' : ' +
                    workplan.schedule_date?.split('T')[1]?.split(':')[1] +
                    ' ' +
                    workplan.start_time_type
                  : workplan?.day_week_month === 'WEEK'
                  ? 'Weekly' +
                    ' ' +
                    (workplan?.week_days && !!workplan?.week_days.length
                      ? workplan?.week_days.join(', ') +
                        ' ' +
                        workplan.schedule_date?.split('T')[1]?.split(':')[0] +
                        ' : ' +
                        workplan.schedule_date?.split('T')[1]?.split(':')[1] +
                        ' ' +
                        workplan.start_time_type
                      : ' ')
                  : workplan?.day_week_month === 'INSTANT'
                  ? 'Instant'
                  : ''
                : '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan && workplan?.assigned_drivers)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(person1Svg)}
              {translate('Assigned to')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan
                ? workplan?.assigned_drivers
                    ?.map((el) => `${el?.first_name} ${el?.last_name}`)
                    .join(', ')
                : '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan && workplan?.assigned_vehicles)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(person1Svg)}
              {translate('Assigned Vehicle')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan
                ? workplan?.assigned_vehicles
                    ?.map((el) => `${el?.vehicle_name} `)
                    .join(', ')
                : '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan?.cities && !!workplan?.cities.length)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(location1Svg)}
              {translate('Cities')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan?.cities?.map((el) => el?.name)?.join(',') ?? '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan?.zones && !!workplan?.zones.length)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(flag1Svg)}
              {translate('Zones')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan?.zones?.map((el) => el?.name)?.join(',') ?? '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan?.sites && !!workplan?.sites.length)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(flag1Svg)}
              {translate('Sites')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan?.sites?.map((el) => el?.name)?.join(',') ?? '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
        {(!workplan || (workplan?.regions && !!workplan?.regions.length)) && (
          <StyledBox1>
            <StyledTypo1>
              {StyledImg(flag1Svg)}
              {translate('Region')}
            </StyledTypo1>{' '}
            <StyledTypo2>
              {workplan?.regions?.map((el) => el?.name)?.join(',') ?? '-'}
            </StyledTypo2>
          </StyledBox1>
        )}
      </>
    );
  };
  return (
    <Card sx={{ height: '100%', position: 'relative' }}>
      <Box p={2}>
        {completedDetailsMode ? (
          <Box textAlign={'left'}>
            <Typography fontSize={'18px'}>{translate('Details')}</Typography>
            <Box
              width={'100%'}
              display={'flex'}
              justifyContent={'space-between'}
              alignItems={'center'}
              p={'10px 0'}
            >
              <Typography
                color={'grey4.main'}
                sx={{ cursor: 'pointer' }}
                onClick={handleShowWorkplanInfo}
              >
                {translate('Workplan')}
                <Typography color="success.main" component="span">
                  {' '}
                  {selectedWorkplan?.name ?? activeWorkplanResult?.name}
                </Typography>{' '}
              </Typography>
              <Box
                display={'flex'}
                gap={'10px'}
                justifyContent={'space-between'}
                alignItems={'center'}
                p={'10px 0'}
              >
                <StyledBox
                  sx={{
                    border: (theme) =>
                      `1px solid ${theme.palette.success.main}`,
                    color: 'success.main'
                  }}
                >
                  {translate('Ended')}
                </StyledBox>

                <IconButton onClick={handleExportClick}>
                  <img src={downloadSvg} alt="download" />
                </IconButton>

                <Popover
                  id={'1'}
                  open={exportOpen}
                  anchorEl={exportEl}
                  onClose={handleExportClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left'
                  }}
                  disableScrollLock={false}
                  PaperProps={{
                    sx: {
                      boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)',
                      borderRadius: '6px',
                      marginTop: '6px',
                      padding: '1rem',
                      width: '200px'
                    }
                  }}
                >
                  <Box display={'flex'} flexDirection={'column'}>
                    <StyledBox1
                      onClick={() => {
                        generateDoc(selectedWorkplan ?? activeWorkplanResult);
                        setExportType('excel');
                      }}
                    >
                      <img
                        src={
                          exportType === 'excel' ? excelLightSvg : excelDarkSvg
                        }
                        alt="excel"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Export as')}
                        {' .xls'}
                      </Typography>
                    </StyledBox1>
                    <StyledBox1 onClick={() => setExportType('print')}>
                      <img
                        src={
                          exportType === 'print' ? printLightSvg : printDarkSvg
                        }
                        alt="printer"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Print')}
                      </Typography>
                    </StyledBox1>
                    <StyledBox1 onClick={() => setExportType('email')}>
                      <img
                        src={
                          exportType === 'email'
                            ? emailLightSvg
                            : emailFilledSvg
                        }
                        alt="excel"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Email')}
                      </Typography>
                    </StyledBox1>

                    {exportType === 'email' && (
                      <>
                        <TextField
                          sx={{
                            maxWidth: '250px',
                            mr: '10px',
                            backgroundColor: '#F5F8FA',
                            height: '44px',
                            outline: 'none',
                            borderRadius: '6px',
                            fontSize: '9px',
                            border: 'none !important',
                            textAlign: 'left',
                            margin: '.4rem 0',

                            '& fieldset': {
                              borderWidth: 0
                            }
                          }}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                          variant="outlined"
                          placeholder={'Email Here'}
                          InputProps={{
                            style: { height: '100%', fontSize: '9px' }
                          }}
                        />

                        <OutlinedButton onClick={() => handleSendReport()}>
                          {translate('Send')}
                        </OutlinedButton>
                      </>
                    )}
                  </Box>
                </Popover>
                <IconButton
                  sx={{
                    background: (theme) => theme.palette.grey2.main,
                    width: '34px',
                    height: '34px'
                  }}
                  onClick={handleClick}
                >
                  <FilterAlt />
                </IconButton>
                <Popover
                  id={'1'}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left'
                  }}
                  disableScrollLock={true}
                  PaperProps={{
                    sx: {
                      boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)',
                      borderRadius: '6px',
                      marginTop: '6px',
                      padding: '24px 2px 2px 19px',
                      width: '209px'
                    }
                  }}
                >
                  <Box display={'flex'} flexDirection={'column'}>
                    <Box
                      display={'flex'}
                      gap={'10px'}
                      alignItems={'center'}
                      p={'5px 19px 10px 0'}
                    >
                      <Button onClick={handleSelectAll} fullWidth>
                        <Typography5>
                          {isAllSelected
                            ? translate('Select')
                            : translate('Deselect')}{' '}
                          {translate('all')}
                        </Typography5>
                      </Button>
                    </Box>

                    {selectOption?.map((option, index) => {
                      return (
                        <FormControlLabel
                          sx={{
                            flexDirection: 'row-reverse',
                            marginRight: 0,
                            marginLeft: '0',
                            justifyContent: 'space-between'
                          }}
                          control={
                            <StyledCheckbox
                              isActive={true}
                              checked={
                                selectedOption?.includes(option) ? true : false
                              }
                              onClick={handleSelect}
                              value={option}
                            />
                          }
                          label={<CheckboxLabel>{option}</CheckboxLabel>}
                        />
                      );
                    })}
                  </Box>
                </Popover>
              </Box>
            </Box>
            <Box sx={{ maxHeight: '423px', overflow: 'auto' }}>
              <Divider />
              <WPInfo workplan={selectedWorkplan ?? activeWorkplanResult} />

              <Box>
                {selectedOption.includes('COLLECTED CONTAINERS') && (
                  <InfoRow
                    value={completedDetails?.collected_planned_count}
                    target={completedDetails?.target}
                    actual={completedDetails?.total_count}
                  />
                )}
                {selectedOption.includes('MISSED CONTAINERS') && (
                  <InfoRow
                    type="warn"
                    value={completedDetails?.missed_planned_count}
                    target={completedDetails?.target}
                    actual={completedDetails?.total_count}
                  />
                )}
                {selectedOption.includes('SKIPPED CONTAINERS') && (
                  <InfoRow
                    type="error"
                    value={completedDetails?.skipped_planned_count}
                    target={completedDetails?.target}
                    actual={completedDetails?.total_count}
                  />
                )}
                {selectedOption.includes('UNPLANNED COLLECTED') && (
                  <InfoRow
                    type="unplanned"
                    value={completedDetails?.unplanned_count}
                    target={completedDetails?.target}
                    actual={completedDetails?.total_count}
                  />
                )}
                {selectedOption.includes('WORKPLAN DURATION') && (
                  <InfoRow1 completedDetails={completedDetails} />
                )}

                <Box></Box>
                <DateComponent />
              </Box>
            </Box>
          </Box>
        ) : (
          <Box textAlign={'left'}>
            <Typography fontSize={'18px'}>{translate('Details')}</Typography>
            <Box
              width={'100%'}
              display={'flex'}
              justifyContent={'space-between'}
              alignItems={'center'}
              p={'10px 0'}
            >
              <Typography fontSize={'14px'} color={'grey4.main'}>
                {translate('Workplan')}
                <Typography color="blue1.main" component="span">
                  {' '}
                  {selectedWorkplan?.name ?? activeWorkplanResult?.name ?? '-'}
                </Typography>{' '}
              </Typography>
              <Box
                display={'flex'}
                gap={'10px'}
                justifyContent={'space-between'}
                alignItems={'center'}
                p={'10px 0'}
              >
                {selectedWorkplan && (
                  <Box
                    p={'5px'}
                    borderRadius={'20px'}
                    sx={{
                      border: (theme) =>
                        `1px solid ${
                          workplanType.find(
                            (el) => el?.value === selectedWorkplan?.status
                          )?.color ?? theme.palette.success.main
                        }`,
                      borderRadius: '6px',
                      color: (theme) =>
                        `${
                          workplanType.find(
                            (el) => el?.value === selectedWorkplan?.status
                          )?.color ?? theme.palette.success.main
                        }`,
                      textAlign: 'center',
                      fontSize: '12px'
                    }}
                    width={'87px'}
                  >
                    {selectedWorkplan?.status ?? 'INACTIVE'}
                  </Box>
                )}
                <IconButton onClick={handleExportClick}>
                  <img src={downloadSvg} alt="download" />
                </IconButton>

                <Popover
                  id={'1'}
                  open={exportOpen}
                  anchorEl={exportEl}
                  onClose={handleExportClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left'
                  }}
                  disableScrollLock={false}
                  PaperProps={{
                    sx: {
                      boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)',
                      borderRadius: '6px',
                      marginTop: '6px',
                      padding: '1rem',
                      width: '200px'
                    }
                  }}
                >
                  <Box display={'flex'} flexDirection={'column'}>
                    <StyledBox1
                      onClick={() => {
                        generateDoc(selectedWorkplan ?? activeWorkplanResult);
                        setExportType('excel');
                      }}
                    >
                      <img
                        src={
                          exportType === 'excel' ? excelLightSvg : excelDarkSvg
                        }
                        alt="excel"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Export as')}
                        {' .xls'}
                      </Typography>
                    </StyledBox1>
                    <StyledBox1 onClick={() => setExportType('print')}>
                      <img
                        src={
                          exportType === 'print' ? printLightSvg : printDarkSvg
                        }
                        alt="printer"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Print')}
                      </Typography>
                    </StyledBox1>
                    <StyledBox1 onClick={() => setExportType('email')}>
                      <img
                        src={
                          exportType === 'email'
                            ? emailLightSvg
                            : emailFilledSvg
                        }
                        alt="excel"
                      />
                      <Typography sx={{ fontSize: '9px' }}>
                        {' '}
                        {translate('Email')}
                      </Typography>
                    </StyledBox1>

                    {exportType === 'email' && (
                      <>
                        <TextField
                          sx={{
                            maxWidth: '250px',
                            mr: '10px',
                            backgroundColor: '#F5F8FA',
                            height: '44px',
                            outline: 'none',
                            borderRadius: '6px',
                            fontSize: '9px',
                            border: 'none !important',
                            textAlign: 'left',
                            margin: '.4rem 0',

                            '& fieldset': {
                              borderWidth: 0
                            }
                          }}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                          variant="outlined"
                          placeholder={'Email Here'}
                          InputProps={{
                            style: { height: '100%', fontSize: '9px' }
                          }}
                        />

                        <OutlinedButton onClick={() => handleSendReport()}>
                          {translate('Send')}
                        </OutlinedButton>
                      </>
                    )}
                  </Box>
                </Popover>
              </Box>
            </Box>
            <Divider />
            <WPInfo workplan={selectedWorkplan ?? activeWorkplanResult} />
            <Divider />
            <StyledBox1>
              <StyledTypo1>
                {translate('Total number of Containers')}
              </StyledTypo1>{' '}
              <StyledTypo2>
                {(selectedWorkplan && selectedWorkplan?.total_planned) ?? '-'}
              </StyledTypo2>
            </StyledBox1>
            <StyledBox1>
              <StyledTypo1>
                {translate('Total number of Planned Container')}
              </StyledTypo1>{' '}
              <StyledTypo2>
                {(selectedWorkplanCountainers &&
                  selectedWorkplanCountainers?.length) ??
                  '-'}
              </StyledTypo2>
            </StyledBox1>
            <StyledBox1>
              <StyledTypo1>{translate('Target')}</StyledTypo1>{' '}
              <StyledTypo2>
                {selectedWorkplan?.collection_container_number ?? '-'}
              </StyledTypo2>
            </StyledBox1>
            <Divider />
            <DateComponent />
          </Box>
        )}
      </Box>
    </Card>
  );
}

const InfoRow1 = ({ type = 'success', completedDetails }) => {
  const calculatePercentage = () => {
    if (completedDetails?.target === 0) {
      return 0;
    }
    return Math.ceil(
      (completedDetails?.collected_planned_count / completedDetails?.target) *
        100
    );
  };
  return (
    <>
      <Box pt={'15px'}>
        <Divider />
      </Box>

      <Box p={'15px 20px'}>
        <StyledTypo>{translate('WORKPLAN DURATION')}</StyledTypo>
      </Box>
      <Box
        p={'5px 20px'}
        gap={'25px'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-around'}
      >
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Est. Time')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            10:00
          </Typography>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            |
          </Typography>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Planned Collected')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {completedDetails?.target}
          </Typography>
        </Box>

        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Actual Time')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {completedDetails?.duration &&
            Number(completedDetails?.duration) >= 0
              ? new Date(Number(completedDetails?.duration) * 1000)
                  .toISOString()
                  .slice(11, 19)
              : '-'}
          </Typography>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Actual Collected')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {completedDetails?.collected_planned_count}
          </Typography>
        </Box>
      </Box>
      <Box
        p={'5px 0px 0 39px '}
        display={'flex'}
        flexDirection={'column'}
        width={'100%'}
        maxWidth={'254px'}
      >
        <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
          {translate('Performance')}
        </Typography>
        <Box>
          <Box>
            <Typography fontWeight={'600'} fontSize={'14px'}>
              {calculatePercentage()}
            </Typography>
            <Box sx={{ color: '#7239EA' }}>
              <LinearProgress
                color={'inherit'}
                sx={{ height: '12px', borderRadius: '12px' }}
                variant="determinate"
                value={calculatePercentage()}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};
const InfoRow = ({ type = 'success', value, target, actual }) => {
  const calculatePercentage = () => {
    if (target === 0 || target === null) {
      return 0;
    }
    return Math.ceil((value / target) * 100);
  };
  return (
    <>
      <Box pt={'15px'}>
        <Divider />
      </Box>

      <Box p={'15px 20px'}>
        <StyledTypo>
          {type === 'success'
            ? translate('collected containers')
            : type === 'warn'
            ? translate('missed containers')
            : type === 'unplanned'
            ? translate('UNPLANNED COLLECTED')
            : translate('Skipped containers')}
        </StyledTypo>
      </Box>
      <Box
        gap={'10px'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-around'}
      >
        <img
          src={
            type === 'success'
              ? successStatus
              : type === 'warn'
              ? warnStatus
              : errorStatus
          }
          alt={'success'}
        />
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {type === 'success'
              ? translate('Planned')
              : type === 'warn'
              ? translate('Missed')
              : type === 'unplanned'
              ? translate('Unplanned')
              : translate('Skipped')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {value ?? '-'}
          </Typography>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            |
          </Typography>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Target')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {target ?? '-'}
          </Typography>
        </Box>

        <img
          src={
            type === 'success'
              ? successCircle
              : type === 'warn'
              ? warningCircle
              : errorCircle
          }
          alt={'success'}
        />
        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Actual')}
          </Typography>
          <Typography fontWeight={'600'} fontSize={'14px'}>
            {actual ?? '-'}
          </Typography>
        </Box>

        <Box display={'flex'} flexDirection={'column'}>
          <Typography color="grey11.main" fontSize={'13px'} fontWeight={'300'}>
            {translate('Performance')}
          </Typography>
          <Box>
            <Typography fontWeight={'600'} fontSize={'14px'}>
              {calculatePercentage()}
            </Typography>
            <Box
              sx={{
                color:
                  calculatePercentage() <= 20
                    ? '#d90e0f'
                    : calculatePercentage() >= 80
                    ? '#59ff56'
                    : '#FFC530'
              }}
            >
              <LinearProgress
                color={'inherit'}
                sx={{ height: '12px', borderRadius: '12px' }}
                variant="determinate"
                value={calculatePercentage()}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default WorkplanDetails;

export const WorkplanType = ({
  color = '#0EA5E9',
  bgcolor = '#E7F6FD',
  children
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '29px',
        padding: '9px 13px',
        borderLeft: `2px solid ${color}`,
        backgroundColor: bgcolor,
        color: color,
        borderRadius: '10px',
        fontSize: '12px',
        whiteSpace: 'nowrap'
      }}
    >
      {children}
    </Box>
  );
};
