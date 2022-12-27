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

const emails = ['username@gmail.com', 'user02@gmail.com'];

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
  const { onClose, selectedValue, open } = props;

  const handleClose = () => {
    onClose(selectedValue);
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  const [age, setAge] = React.useState(10);

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <Dialog onClose={handleClose} open={open}>
      <Box sx={{ minWidth: '600px' }}>
        <Box p={'34px 29px'} display={'flex'} justifyContent={'space-between'}>
          <Typography>Share (2) Reports</Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: '#EFF2F5' }} />
        <Box
          p={'34px 29px'}
          display={'flex'}
          flexDirection={'column'}
          gap={'10px'}
        >
          <Typography>Share via email</Typography>
          <Box display={'flex'} gap={'10px'}>
            <StyledTextField
              placeholder="Email"
              sx={{ flex: '1' }}
            ></StyledTextField>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={age}
              label="Age"
              onChange={handleChange}
            >
              <MenuItem value={10}>Share as .Pdf</MenuItem>
              <MenuItem value={20}>Share as .CSV</MenuItem>
              <MenuItem value={30}>Share as .XLS</MenuItem>
            </Select>
            <Button
              sx={{
                backgroundColor: 'purple',
                color: 'white',
                minWidth: '115px'
              }}
              variant={'contained'}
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

export default function Share() {
  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(emails[1]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setSelectedValue(value);
  };

  return (
    <div>
      <Button
        variant="contained"
        onClick={handleClickOpen}
        endIcon={<ShareIcon />}
        sx={{ ml: 2 }}
      >
        Share
      </Button>
      <SimpleDialog
        selectedValue={selectedValue}
        open={open}
        onClose={handleClose}
      />
    </div>
  );
}
