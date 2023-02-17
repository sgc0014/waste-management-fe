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

    if (!detailedReports) {
      headers = ['LIFT_ID', 'LICENSE_PLATE_ID', 'EVENT_START', 'EVENT_END', 'CITY', 'ZONE', 'TOTAL_BINS',
        "ADDRESS",
        "BIN_UUID",
        "LIFT_STATUS",
        "PIC_URL",
        "BIN_POSITION",
        "BIN_POSITION_URL",
        "BIN_COLOR",
        "BIN_COLOR_URL",
        "BIN_SIZE",
        "BIN_SIZE_URL",
        "BIN_CAPACITY",
        "BIN_CAPACITY_URL"
      ]
    } else {
      headers = ['LIFT_ID', 'CITY', 'ZONE', 'LICENSE_PLATE_ID', 'EVENT_START']
    }
    const finalQuery = {
      ...filterQueryParams,
      event_ids: (finalEventId && !allEvents) ? "'" + finalEventId + "'" : undefined,
      export: allEvents ? 'queue' : undefined,
      offset: allEvents ? 500 : rows.length >= 500 ? 500 : rows.length,
      type: 'email',
      file_format: type,
      email,
      page,
      order,
      sort,
      columns_headers: headers

    }

    axios1
      .post('api/get_doc_v2',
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
