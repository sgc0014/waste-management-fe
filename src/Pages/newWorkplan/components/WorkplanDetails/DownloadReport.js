import {
  Box,
  Button,
  Collapse,
  IconButton,
  List,
  ListItemText,
  Popover,
  TextField,
  Typography,
  styled
} from '@mui/material';
import downloadSvg from '../../../../assets/images/download.svg';
import emailFilledSvg from '../../../../assets/images/email-filled.svg';
import emailLightSvg from '../../../../assets/images/emailLight.svg';
import excelDarkSvg from '../../../../assets/images/excelDark.svg';
import excelLightSvg from '../../../../assets/images/file-excel.svg';
import printDarkSvg from '../../../../assets/images/printDark.svg';
import printLightSvg from '../../../../assets/images/printer.svg';

import { OutlinedButton } from '@/Components/Buttons';
import { translate } from '@/helpers/common';
import { useSelector } from 'react-redux';
import { Fragment, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios1, { API } from '../../../../axiosConfig1';
import { DateRange, KeyboardArrowRight } from '@mui/icons-material';
import {
  LocalizationProvider,
  PickersDay,
  StaticDateRangePicker
} from '@/Components/DatePickers';
import { AdapterMoment } from '@/Components/DatePickers/AdapterMoment';
import moment from 'moment';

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

function DownloadReport() {
  const {
    activeWorkplanResult,
    selectedWorkplan,
    selectedWorkplanCountainers,
    workplanType,
    completedDetails,
    currentWpReportDate
  } = useSelector((state) => state.workplanReducer);
  const [email, setEmail] = useState(null);
  const [exportType, setExportType] = useState('email');
  const [pendingTask, setPendingTask] = useState(null);
  const [expand, setExpand] = useState(false);

  useEffect(() => {
    if (pendingTask) {
      toast.info('Please wait preparing your file.');

      getLinkForPending();
    }
  }, [pendingTask]);

  const getLinkForPending = async () => {
    setPendingTask(null);
    window.open(API.slice(0, -1) + pendingTask?.path, '_blank');
  };

  const [exportEl, setExportEl] = useState(null);
  const exportOpen = Boolean(exportEl);

  const handleExportClick = (e) => {
    setExportEl(e.currentTarget);
  };
  const handleExportClose = () => {
    setExportEl(null);
  };
  const handleSendReport = () => {
    if (email && !!email.length) {
      handleExportClose();
      sendDoc(email, selectedWorkplan ?? activeWorkplanResult);
    } else {
      toast.error('Please enter a valid email.');
    }
  };
  const generateDoc = async (workplan, dateRange) => {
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
            date: !dateRange ? currentWpReportDate : undefined,
            from_date: dateRange?.from_date ?? undefined,
            to_date: dateRange?.to_date ?? undefined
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
  return (
    <div>
      {' '}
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
          <Box>
            <StyledBox1
              onClick={() => {
                setExpand((prev) => !prev);
              }}
            >
              <img
                src={exportType === 'excel' ? excelLightSvg : excelDarkSvg}
                alt="excel"
              />
              <Typography sx={{ fontSize: '10px' }}>
                {' '}
                {translate('Export as')}
                {' .xls'}
              </Typography>
            </StyledBox1>
            <Collapse in={expand}>
              <List style={{ paddingLeft: '14px' }}>
                <li
                  onClick={() => {
                    generateDoc(selectedWorkplan ?? activeWorkplanResult);
                    setExportType('excel');
                  }}
                >
                  <Button sx={{ color: (theme) => theme.palette.grey12.main }}>
                    <KeyboardArrowRight
                      style={{ marginRight: '4px' }}
                      fontSize="small"
                    />
                    <Typography
                      sx={{ fontSize: '10px', textTransform: 'capitalize' }}
                    >
                      Selected Date
                    </Typography>
                  </Button>
                </li>
                <InnerPopover
                  onClick={(dateRange) => {
                    generateDoc(
                      selectedWorkplan ?? activeWorkplanResult,
                      dateRange
                    );
                    setExportType('excel');
                  }}
                />
              </List>
            </Collapse>
          </Box>

          <StyledBox1 onClick={() => setExportType('print')}>
            <img
              src={exportType === 'print' ? printLightSvg : printDarkSvg}
              alt="printer"
            />
            <Typography sx={{ fontSize: '10px' }}>
              {' '}
              {translate('Print')}
            </Typography>
          </StyledBox1>
          <StyledBox1 onClick={() => setExportType('email')}>
            <img
              src={exportType === 'email' ? emailLightSvg : emailFilledSvg}
              alt="excel"
            />
            <Typography sx={{ fontSize: '10px' }}>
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
                  fontSize: '10px',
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
                  style: { height: '100%', fontSize: '10px' }
                }}
              />

              <OutlinedButton onClick={() => handleSendReport()}>
                {translate('Send')}
              </OutlinedButton>
            </>
          )}
        </Box>
      </Popover>
    </div>
  );
}

function InnerPopover({ onClick }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [date, setDate] = useState([null, null]);
  const { activeWorkplanResult, selectedWorkplan } = useSelector(
    (state) => state.workplanReducer
  );

  const handleClick = (event) => {
    if (selectedWorkplan || activeWorkplanResult) {
      setAnchorEl(event.currentTarget);
    } else {
      toast.error('Please select one workplan.');
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const renderWeekPickerDay = (day, DateRangeDayProps) => {
    return <PickersDay {...DateRangeDayProps} />;
  };

  return (
    <div>
      <li onClick={handleClick}>
        <Button sx={{ color: (theme) => theme.palette.grey12.main }}>
          <DateRange
            style={{
              width: '14px',
              height: '14px',
              marginRight: '9px'
            }}
            fontSize="small"
          />
          <Typography
            sx={{
              fontSize: '10px',
              textTransform: 'capitalize',
              color: (theme) => theme.palette.primary.main,
              textDecoration: 'underline'
            }}
          >
            Select Date Range
          </Typography>
        </Button>
      </li>

      <Popover
        id="inner-popover"
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
      >
        <LocalizationProvider dateAdapter={AdapterMoment}>
          <StaticDateRangePicker
            disableFuture
            displayStaticWrapperAs="desktop"
            value={date}
            calendars={1}
            sx={{ minHeight: '200px' }}
            slotProps={{ textField: { size: 'small' } }}
            renderDay={renderWeekPickerDay}
            onChange={(newValue) => {
              if (newValue[0] && !newValue[1]) {
                setDate([newValue[0], newValue[0]]);
              } else {
                setDate(newValue);
              }
            }}
            renderInput={(startProps, endProps) => (
              <Fragment>
                <TextField {...startProps} />
                <Box sx={{ mx: 2 }}> to </Box>
                <TextField {...endProps} />
              </Fragment>
            )}
          />
        </LocalizationProvider>
        <Box padding={'3px 1px 7px 30px'}>
          <Button
            color="primary"
            variant={'outlined'}
            onClick={() => {
              if (selectedWorkplan || activeWorkplanResult) {
                if (date[0] && date[1]) {
                  onClick({
                    from_date: moment(date[0]).format('YYYY-MM-DD'),
                    to_date: moment(date[1]).format('YYYY-MM-DD')
                  });
                } else {
                  toast.error('Please select two dates.');
                }
              } else {
                toast.error('Please select one workplan.');
              }
            }}
          >
            Export
          </Button>
        </Box>
      </Popover>
    </div>
  );
}

export default DownloadReport;
