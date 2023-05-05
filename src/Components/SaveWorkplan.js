import Close from '@mui/icons-material/Close';
import {
  Box,
  Divider,
  IconButton,
  TextField,
  styled
} from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import * as React from 'react';
import { toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

import { useDispatch, useSelector } from 'react-redux';
import { setWorkplanAllFilter } from '../Redux/Action/workplanAction';




const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: '1'
}));

function SimpleDialog(props) {
  const { onClose, selectedValue, open, setSelectedValue, sendData, loading, selectedWorkplan, dispatch } = props;
  const handleClose = () => {
    onClose();
  };


  console.log('selectedWorkplan', selectedWorkplan)


  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box sx={{ minWidth: '600px' }}>
        <Box p={'31px 29px 19px 29px'} display={'flex'} justifyContent={'space-between'}>
          <Typography>{!selectedWorkplan ? 'Add Workplan to List' : 'Edit ' + selectedWorkplan?.name} </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: '#EFF2F5' }} />
        <Box
          p={'20px 34px 29px'}
          display={'flex'}
          flexDirection={'column'}
          gap={'10px'}
        >
          <Typography>Workplan Name</Typography>
          <Box display={'flex'} gap={'10px'}>
            <StyledTextField
              placeholder="Workplan"
              value={selectedValue}
              onChange={(e) => {
                dispatch(setWorkplanAllFilter({
                  name: e.target.value
                }))
                setSelectedValue(e.target.value)
              }}
              sx={{ flex: '1' }}
            ></StyledTextField>

            <Button
              sx={{
                color: 'white',
                minWidth: '115px'
              }}
              color="success"
              variant={'contained'}
              onClick={() => {
                sendData()
              }}
              disabled={loading}
            >
              {!selectedWorkplan ? 'Add' : 'Edit'}
            </Button>
          </Box>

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

export default function SaveWorkplan({ type = "workplan", open, setOpen, handleSaveWorkplan }) {
  const dispatch = useDispatch()
  const [favoriteName, setFavoriteName] = React.useState('');
  const { selectedWorkplan, editWorkplan, loading, name } = useSelector(state => state.workplanReducer)
  console.log('name===>', name, favoriteName, selectedWorkplan || editWorkplan)
  React.useEffect(() => {
    if (selectedWorkplan) {
      setFavoriteName(selectedWorkplan?.name)
    } else if (editWorkplan) {
      setFavoriteName(editWorkplan?.name)

    } else {

      setFavoriteName(name ?? '')
    }

  }, [selectedWorkplan, editWorkplan])






  const handleClose = () => {
    setOpen(false);
  };
  const handleFavorite = () => {
    handleSaveWorkplan('workplan')
  }
  const successMessage = () => {
    toast.success('Filter added to favorite list.');
    setFavoriteName('')
    handleClose()
  }


  return (
    <div>

      <SimpleDialog
        selectedValue={favoriteName}
        setSelectedValue={setFavoriteName}
        open={open}
        onClose={handleClose}
        sendData={handleFavorite}
        favoriteName={favoriteName}
        setFavoriteName={setFavoriteName}
        type={type}
        loading={loading}
        selectedWorkplan={selectedWorkplan || editWorkplan}
        dispatch={dispatch}
      />
    </div>
  );
}
