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
import "react-toastify/dist/ReactToastify.css";

import { useDispatch, useSelector } from 'react-redux';
import { favoriteDashboard, filterStart } from '../../../Redux/Action/filterAction';
import { useTranslation } from 'react-i18next';




const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: '1',
  direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'
}));

function SimpleDialog(props) {
  const {t:translate} = useTranslation()

  const { onClose, favoriteName, open, setFavoriteName, sendData, type, loading } = props;
  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };




  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box sx={{ minWidth: '600px' }}>
        <Box p={'31px 29px 19px 29px'} display={'flex'} flexDirection={localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'} justifyContent={'space-between'}>
          <Typography
            textAlign={localStorage.getItem('language') === 'he' ? 'right' : 'left'}
          >{type === 'filter' ? translate('Save to favorite Power Filter') : translate('Save to favorite Power Filter')}</Typography>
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
          <Typography
            textAlign={localStorage.getItem('language') === 'he' ? 'right' : 'left'}

          >{translate("Filter Name")}</Typography>
          <Box display={'flex'} flexDirection={localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'} gap={'10px'}>
            <StyledTextField
              placeholder={translate("Favorite")}
              value={favoriteName}
              onChange={(e) => {
                setFavoriteName(e.target.value)
              }}
              sx={{ flex: '1' ,}}
              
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
          <Typography>

              {translate("Save")}
              </Typography>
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

export default function FavoriteModal({ type = "filter", open, setOpen, handleFilter }) {
  const dispatch = useDispatch()
  const [favoriteName, setFavoriteName] = React.useState('');
  const { favorite, loading } = useSelector(state => state.filterReducer)
  const {t:translate} = useTranslation()

  React.useEffect(() => {
    if (favorite && favorite?.type === type) {
      setFavoriteName(favorite?.name)
    } else {
      setFavoriteName('')
    }
  }, [favorite])




  const handleClose = () => {
    setFavoriteName('')
    setOpen(false);
  };
  const handleFavorite = () => {
    handleFilter && handleFilter()

    dispatch(favoriteDashboard({
      name: favoriteName,
      type: type
    }, successMessage))
  }
  const successMessage = () => {
    toast.success(translate('Filter added to favorite list.'));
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
      />
    </div>
  );
}
