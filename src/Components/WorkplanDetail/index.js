import { DeleteOutline } from '@mui/icons-material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Divider, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import moment from 'moment-timezone';
import PropTypes from 'prop-types';
import * as React from 'react';
import { Card } from 'react-bootstrap';
import Preview from './previewWorkplan';




const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#1C1536',
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 400
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#CECCDB',
  fontSize: '14px',

}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#707070',
  fontSize: '11px',

}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#363636',
  fontSize: '12px',
  fontWeight: 500

}));
function SimpleDialog(props) {
  const { onClose, open, openDialog: setOpenDialog } = props;




  return (
    <Dialog components={'card'} onClose={onClose} open={open}>
      <Card>
        <Preview selectedWorkplan={open}  />
      </Card>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Detail({ openDialog, setOpenDialog, noBtn = false }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (setOpenDialog) {

      setOpen(openDialog)
    }
  }, [openDialog])

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setOpenDialog && setOpenDialog(false)
  };

  return (
    <div>
      {!noBtn && <Button onClick={handleClickOpen} color="secondary" variant='contained'>See more</Button>}
      <SimpleDialog
        openDialog={openDialog}
        open={open}
        onClose={handleClose}
      />
    </div>
  );
}