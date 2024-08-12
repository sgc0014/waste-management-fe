
import { Box, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

function SimpleDialog(props) {
  const { onClose, open, title, onConfirm,YesButtonTitle,NoButtonTitle } = props;
  const {t:translate} = useTranslation()

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog PaperProps={{sx:{
      direction: localStorage.getItem('language') === 'he'?"rtl" : "ltr"
    }}} onClose={handleClose} open={open}>
      <DialogTitle>
        {title ?? 'Are you sure you want to end the workplan ? '}
      </DialogTitle>
      <Box
        minWidth={'300px'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        p={'30px 30px'}
      >
        <Button variant="contained" onClick={onConfirm}>
          <Typography fontSize={'14px'} textTransform={'capitalize'}>
            {' '}
            {translate(YesButtonTitle)}
          </Typography>
        </Button>
        <Button variant="outlined" onClick={handleClose} color="error">
          <Typography fontSize={'14px'} textTransform={'capitalize'}>
            {' '}
            {translate(NoButtonTitle)}
          </Typography>
        </Button>
      </Box>
    </Dialog>
  );
}

export default function CustomDialog({ open, onClose, onConfirm, title,YesButtonTitle='Confirm',NoButtonTitle='Decline' }) {
  return (
    <div>
      <SimpleDialog
        open={open}
        onClose={onClose}
        onConfirm={onConfirm}
        title={title}
        YesButtonTitle={YesButtonTitle}
        NoButtonTitle={NoButtonTitle}
      />
    </div>
  );
}
