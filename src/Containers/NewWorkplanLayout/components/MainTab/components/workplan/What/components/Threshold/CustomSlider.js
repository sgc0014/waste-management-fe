import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { Typography } from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp, Replay } from '@mui/icons-material';

function valuetext(value) {
  return `${value}°C`;
}

export default function CustomSlider({ hideMin = false, hideMax = false }) {
  const [value, setValue] = React.useState([20, 37]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box display={'flex'} gap={'15px'} alignItems={'center'}>
      {!hideMin && <Box width={'55px'} padding={'5px'} display={'inline-flex'} alignItems={'center'} border={'1px solid #E1E3EA'} borderRadius={'10px'}>
        <Box display={'flex'} flexDirection={'column'}>
          <Typography fontSize={'10px'} sx={{ color: '#222222' }}>Min</Typography>
          <Typography fontSize={'14px'} sx={{ color: '#222222' }}>0</Typography>
        </Box>
        <Box display={'flex'} alignItems={'center'} flexDirection={'column'}>
          <KeyboardArrowUp />
          <KeyboardArrowDown />
        </Box>
        <Box>

        </Box>

      </Box>}
      <Box sx={{ width: 300 }}>
        <Slider
          getAriaLabel={() => 'Temperature range'}
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          step={10}
          marks
          min={0}
          max={100}
          size='small'
        />
      </Box>
      <Box display={'inline-flex'} alignItems={'center'}>

        <Box width={'55px'} padding={'5px'} display={'inline-flex'} alignItems={'center'} border={'1px solid #E1E3EA'} borderRadius={'10px'}>
          <Box display={'flex'} flexDirection={'column'}>
            <Typography fontSize={'10px'} sx={{ color: '#222222' }}>Max</Typography>
            <Typography fontSize={'14px'} sx={{ color: '#222222' }}>0</Typography>
          </Box>
          <Box display={'flex'} alignItems={'center'} flexDirection={'column'}>
            <KeyboardArrowUp />
            <KeyboardArrowDown />
          </Box>
          <Box>

          </Box>

        </Box>
        <Replay fontSize={'small'} />
      </Box>

    </Box>

  );
}