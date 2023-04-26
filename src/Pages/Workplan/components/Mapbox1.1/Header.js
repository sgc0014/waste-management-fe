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

function Header({
  selectedCity,
  selectedZone,
  selectedDate,
  selectedVechile,
  selectedMeasures,
  selectedWorkplan
}) {
  const [selectedValue, setSelectedValue] = useState('Planned');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{
        padding: '1rem 0'
      }}
    >
      <Grid container item xs={1} sx={{ mt: '10px' }}>
        <Typography level="h2" fontSize="md" sx={{ mb: '0', pl: '10px' }}>
          Showing:
        </Typography>
      </Grid>
      <Grid container item xs={6} sx={{ mt: '10px' }}>
        <Grid item xs={4} alignItems={'center'}>
          <Typography variant="body2" color="grey.main">
            Workplan:
            <Typography color={'grey3.main'} component={'span'}>
              {' '}
              {selectedWorkplan?.name ?? ''} {'|'}
            </Typography>
          </Typography>
        </Grid>
        <Grid item xs={4} alignItems={'center'}>
          <Typography variant="body2" color="grey.main">
            City:
            <Typography color={'grey3.main'} component={'span'}>
              {' '}
              {selectedCity?.join(',')} {'|'}
            </Typography>
          </Typography>
        </Grid>
        <Grid item xs={4}>
          <Typography variant="body2" color="grey.main">
            Zones:
            <Typography color={'grey3.main'} component={'span'}>
              {' '}
              {selectedZone?.join(',')} {'|'}
            </Typography>
          </Typography>
        </Grid>
        {/* <Grid item xs={3}>
          <Typography variant="body2" color="text.secondary">
            When: {moment().format('D MMM YYYY')}
          </Typography>
        </Grid> */}
      </Grid>
      <Grid container item xs={5}
      >
        <Grid item xs={4}>
          <FormControlLabel
            value="Planned"
            checked={selectedValue === 'Planned'}
            onChange={handleChange}
            control={<Radio />}
            label={<Typography fontSize={'small'}>Planned Route</Typography>}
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
      <Grid container item xs={1}></Grid>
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
