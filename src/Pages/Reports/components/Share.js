import Close from '@mui/icons-material/Close';
import ShareIcon from '@mui/icons-material/Share';
import {
  Box,
  Divider,
  IconButton,
  MenuItem,
  Select,
  TextField,
  styled
} from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import * as React from 'react';
import axios1 from '../../../axiosConfig1';
import { ToastContainer, toast } from 'react-toastify';
import { useSelector } from 'react-redux';




const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: '1'
}));
const Typo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  color: 'typo'
}));

function SimpleDialog(props) {
  const { onClose, email, open, setEmail, type, setType, sendData, selected } = props;

  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };


  const handleChange = (event) => {
    setType(event.target.value);
  };

  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box sx={{ minWidth: '600px' }}>
        <Box p={'34px 29px'} display={'flex'} justifyContent={'space-between'}>
          <Typography>Share {!!selected.length ? `(${selected.length})` : ''} Reports</Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: '#EFF2F5' }} />
        <Box
          p={'0 34px 29px'}
          display={'flex'}
          flexDirection={'column'}
          gap={'10px'}
        >
          <Typography>Share via email</Typography>
          <Box display={'flex'} gap={'10px'}>
            <StyledTextField
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
              }}
              sx={{ flex: '1' }}
            ></StyledTextField>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={type}
              label="Age"
              onChange={handleChange}
            >
              <MenuItem value={'xls'}>Share as .XLS</MenuItem>
              <MenuItem value={'csv'}>Share as .CSV</MenuItem>
              <MenuItem value={'pdf'}>Share as .Pdf</MenuItem>
            </Select>
            <Button
              sx={{
                backgroundColor: 'purple',
                color: 'white',
                minWidth: '115px'
              }}
              variant={'contained'}
              onClick={sendData}
            >
              Share
            </Button>
          </Box>
          <Typography fontSize={'small'} color="black">
            Add the email you want to share with <br /> comma bteween each mail
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired
};

export default function Share({ filterParamsData, selected, rows, headCells, allEvents,
  page,
  order,
  sort,
  rowsPerPage,
  detailedReports
}) {
  const { group_by } = useSelector(state => state.filterReducer)

  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [type, setType] = React.useState('xls');


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setEmail('')
    setOpen(false);
  };
  const sendData = async () => {
    const filterQueryParams = filterParamsData();
    const rowsId = !selected.length && !!rows.length && rows.map(el => el?.EVENT_ID)

    const finalEventId = !!selected.length
      ? selected.reduce(
        (f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`
      )
      : rowsId && !!rowsId.length ?
        rowsId.reduce(
          (f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`
        )
        :
        undefined;

    // const headers = headCells.map(el => {
    //   if (el?.id.includes('EVENT_ID')) {
    //     return {
    //       ...el,
    //       id: 'LIFT_ID'
    //     }
    //   }
    //   if (el?.id.includes('PLATE_ID')) {
    //     return {
    //       ...el,
    //       id: 'LICENSE_PLATE_ID'
    //     }
    //   }
    //   if (el?.id.includes('START_TIME')) {
    //     return {
    //       ...el,
    //       id: 'EVENT_START'
    //     }
    //   }
    //   if (el?.id.includes('END_TIME')) {
    //     return {
    //       ...el,
    //       id: 'EVENT_END'
    //     }
    //   }
    //   return el
    // })
    //   .filter(el => el?.visible).map(elem => elem?.id)
    let headers = []

    if (detailedReports) {
      headers = [
        "LIFT_ID",
        "CITY",
        "ZONE",
        "ADDRESS",
        "LICENSE_PLATE_ID",
        "EVENT_START",
        "EVENT_END",
        "GPS_LOCATION",
        "TOTAL_BINS",
        "BEGIN_URL",
        "MIDDLE_URL",
        "END_URL",
        "OCCURENCE_TIME",
        "BIN_POSITION_0",
        "BIN_POSITION_1",
        "BIN_POSITION_2",
        "BIN_POSITION_3",
        "BIN_POSITION_4",
        "BIN_POSITION_5",
        "BIN_COLOR_0",
        "BIN_COLOR_1",
        "BIN_COLOR_2",
        "BIN_COLOR_3",
        "BIN_COLOR_4",
        "BIN_COLOR_5",
        "BIN_CAPACITY_0",
        "BIN_CAPACITY_1",
        "BIN_CAPACITY_2",
        "BIN_CAPACITY_3",
        "BIN_CAPACITY_4",
        "BIN_CAPACITY_5",
        "BIN_SIZE_0",
        "BIN_SIZE_1",
        "BIN_SIZE_2",
        "BIN_SIZE_3",
        "BIN_SIZE_4",
        "BIN_SIZE_5",
      ]
    } else {

      headers = [
        "EVENT_START",
        "TOTAL_LIFTS",
        "TOTAL_BINS",
        "POSITION_OPEN",
        "POSITION_CLOSE",
        "SIZE_240_360",
        "SIZE_770_1100",
        "COLOR_GREEN",
        "COLOR_BLUE",
        "COLOR_ORANGE",
        "COLOR_UNKNOWN",
        "CAPACITY_0",
        "CAPACITY_50",
        "CAPACITY_100",
      ]
      if (group_by?.name?.toLowerCase()?.includes('vehicle')) {

        headers = ["PLATE_ID", "CITY", ...headers]
      } else {
        headers = ["CITY", "PLATE_ID", ...headers]

      }
    }
    const finalQuery = {
      ...filterQueryParams,
      event_ids: (finalEventId && !allEvents) ? "'" + finalEventId + "'" : undefined,
      export: allEvents ? 'queue' : undefined,
      offset: allEvents ? 500 : rows.length >= 500 ? 500 : rows.length,
      type: 'email',
      file_format: type,
      email,
      page: 1,
      order,
      sort,
      columns_headers: headers

    }

    axios1
      .post(detailedReports ? '/api/details_report' : '/api/summary_report',
        {
          ...finalQuery
        }
      )
      .then((res) => {
        toast.success('Email sent successfully');

        handleClose()
      });
  };
  return (
    <div>
      <Button
        variant="contained"
        onClick={handleClickOpen}
        endIcon={<ShareIcon />}
        sx={{ ml: '8px' }}
      >
        Share
      </Button>
      <ToastContainer />
      <SimpleDialog
        selectedValue={email}
        setSelectedValue={setEmail}
        open={open}
        onClose={handleClose} type={type}
        setType={setType}
        sendData={sendData}
        email={email}
        setEmail={setEmail}
        selected={selected}
      />
    </div>
  );
}
