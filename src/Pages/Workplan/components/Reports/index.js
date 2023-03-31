import { Box, Button, Card, CardContent, FormControl, FormControlLabel, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import SummaryWorkpanReport from './SummaryWorkplan';
import DetailedWorkplan from './DetailedWorkplan';


const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 600
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({

  fontSize: '14px'
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));


function WorkpanReport() {
  const [value, setValue] = React.useState('summary');

  const handleRadioChange = (event) => {
    setValue((event.target).value);

  };

  return (
    <Box mt={'15px'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'} >
        <Typography fontWeight={600}>Compare &gt;</Typography>
        <FormControl>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            onChange={handleRadioChange}
            value={value}
          >
            <StyledFormControlLabel value="summary" control={<Radio />} sx={{ color: value === 'summary' ? 'black' : 'grey' }} label="Summary Report" />
            <StyledFormControlLabel value="detailed" control={<Radio />} sx={{ color: value === 'detailed' ? 'black' : 'grey' }} label="Detailed Report" />


          </RadioGroup>
        </FormControl>
      </Box>
      <Card>

        {value === 'summary' ?
          <SummaryWorkpanReport />
          :
          <DetailedWorkplan />

        }


      </Card >
    </Box>
  )
}

export default WorkpanReport