import Close from '@mui/icons-material/Close';
import ShareIcon from '@mui/icons-material/Share';
import { Box, Divider, IconButton, TextField } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import * as React from 'react';


const emails = ['username@gmail.com', 'user02@gmail.com'];

function SimpleDialog(props) {
  const { onClose, selectedValue, open } = props;

  const handleClose = () => {
    onClose(selectedValue);
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  return (
    <Dialog onClose={handleClose} open={open}>
      <Box sx={{ minWidth: '600px' }}>
        <Box
          p={'34px 29px'}
          display={'flex'} justifyContent={'space-between'}>
          <Typography>
            Share (2) Reports
          </Typography>
          <IconButton><Close /></IconButton>
        </Box>
        <Divider sx={{ background: '#EFF2F5' }} />
        <Box display={'flex'}>
          <Typography>
            Share via email
          </Typography>
          <Box>
            <TextField></TextField>
            
          </Box>
        </Box>

      </Box>

    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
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


      <Button variant="contained" onClick={handleClickOpen} endIcon={<ShareIcon />} sx={{ ml: 2 }}>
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
