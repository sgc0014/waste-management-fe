import {
  Box,
  FormControlLabel,
  Grid,
  Radio,
  Tab,
  Tooltip,
  Typography
} from '@mui/material';
import moment from 'moment';

// import Test from '../../../../assets/images/Marker.png';
import { styled } from '@mui/system';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { translate } from '@/helpers/common';

function Header({
  selectedCity,
  selectedZone,
  selectedDate,
  selectedVechile,
  selectedMeasures,
  selectedWorkplan,

}) {
  const { driverList, vechileList, driversData } = useSelector(state => state.workplanReducer)
  const [selectedValue, setSelectedValue] = useState('Planned');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
  const getAssignedTo = () => {
    if (selectedWorkplan?.is_active === 'driver') {
      return (selectedWorkplan && selectedWorkplan.drivers) ? selectedWorkplan.drivers.map(el => {
        return `${el?.first_name} ${el?.last_name}`
      }).join(', ')
        : ''
    }
    return (selectedWorkplan && selectedWorkplan.vehicles) ? selectedWorkplan.vehicles.map(el => {
      return `${el?.licence_plate}`
    }).join(', ')
      : ''
  }
  return (
    <Grid
      container
      spacing={2}
      sx={{
        padding: '0.5rem 0'
      }}
    >
      <Grid container item xs={1} sx={{ mt: '10px' }}>
        <Typography level="h2" fontSize="md" sx={{ mb: '0', pl: '8px' }}>
          {translate('Showing')}:
        </Typography>
      </Grid>
      <Grid container item xs={8} sx={{ mt: '14px' }}>
        <Grid item xs={3} alignItems={'center'}>
          <Typography variant="body2" color="grey.main">
            Workplan:
            <Typography variant="body2" color={'grey3.main'} component={'span'}>
              {' '}
              {selectedWorkplan?.name ?? ''} {'|'}
            </Typography>
          </Typography>
        </Grid>
        <Grid item xs={3} alignItems={'center'}>
          <Typography variant="body2" color="grey.main">
            Assigned to:
            <Typography variant="body2" color={'grey3.main'} component={'span'}>
              {' '}
              {getAssignedTo() ?? '-'} {'|'}
            </Typography>
          </Typography>
        </Grid>
        <Grid item xs={3}>
          <Typography variant="body2" color="grey.main">
            {translate("Last Execution")}
            <Typography variant="body2" color={'grey3.main'} component={'span'}>
              {' '}
              {moment(selectedWorkplan?.last_schedule_date).format('D MMM YYYY')} {'|'}

            </Typography>
          </Typography>
        </Grid>
        <Grid item xs={3}>
          <Typography variant="body2" color="grey.main">
            {translate("Next Execution")}
            <Typography variant="body2" color={'grey3.main'} component={'span'}>
              {' '}
              {moment(selectedWorkplan?.next_schedule_date).format('D MMM YYYY')}

            </Typography>
          </Typography>
        </Grid>
      </Grid>
      <Grid container item xs={3}
      >
        <Grid item xs={4}>
          <FormControlLabel
            value="Planned"
            checked={selectedValue === 'Planned'}
            onChange={handleChange}
            control={<Radio />}
            label={<Typography whiteSpace={'nowrap'} fontSize={'small'}>
              {translate("Planned Route")}
          </Typography>}
          />
        </Grid>
        {/* <Grid item xs={4}>
          <FormControlLabel
            value="Actual"
            checked={selectedValue === 'Actual'}
            onChange={handleChange}

            control={<Radio />}
            label={<Typography fontSize={'small'}>Actual Route</Typography>}
          />
        </Grid>
        <Grid item xs={4}>
          <FormControlLabel
            checked={selectedValue === 'Both'}
            onChange={handleChange}
            value="Both"
            control={<Radio />}
            label={<Typography fontSize={'small'}>Both</Typography>}
          />
        </Grid> */}
      </Grid>
    </Grid>
  );
}

export default Header;
const StyledTab = styled(Tab, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme }) => ({
  color: '#181c3270',
  padding: '12px 8px',
  '&.Mui-selected': {
    color: theme.palette.text.primary
  }
}));

const autocompleteService = { current: null };
