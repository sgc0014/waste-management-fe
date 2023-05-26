import { Close } from '@mui/icons-material';
import { Box, Grid, IconButton } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import PropTypes from 'prop-types';
import * as React from 'react';
import { Card } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import Preview from './editWorkplan';
import { resetWorkplanFilter, setWorkplanAllFilter } from '@/Redux/Action/workplanAction';




function SimpleDialog(props) {
  const { onClose, open, openDialog: setOpenDialog } = props;




  return (
    <Dialog components={'card'} PaperProps={{
      style: { maxWidth: '1300px' }
    }} onClose={onClose} open={open}>
      <Card style={{ maxWidth: '1300px', overflow: 'hidden', padding: '25px 5px', position: 'relative' }}>
        <Grid container spacing={1}>


          <Preview onClose={onClose} selectedWorkplan={open} />
          <Box position={'absolute'} top={'2px'} right={'10px'}>

            <IconButton onClick={onClose}>
              <Close sx={{ fill: '#000' }} fontSize={'small'} />
            </IconButton>
          </Box>

        </Grid>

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
  const dispatch = useDispatch()

  React.useEffect(() => {
    if (setOpenDialog) {

      setOpen(openDialog)
    }
  }, [openDialog])

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(null);
    setOpenDialog && setOpenDialog(false)
    dispatch(resetWorkplanFilter())
    dispatch(setWorkplanAllFilter({
      selectedWorkplan: null,
      showWorkplanRoute: false
    }))



  };
  console.log(open)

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