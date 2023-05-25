import { Box, Button, Card, FormControl, FormControlLabel, Typography, styled } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import SummaryWorkpanReport from './SummaryWorkplan';
import WorkpanReportList from './workplanList';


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
  const { executedData } = useSelector(state => state.workplanReducer)

  const [workplanMode, setWorkplanMode] = React.useState(true);
  const [detailed, setDetailed] = useState(false)



  console.log('workplanMode', workplanMode)


  return (
    <Box mt={'15px'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'} >
        {workplanMode

          ?
          <Typography fontWeight={600}>Compare &gt;</Typography>

          :
          <Button onClick={() => {
            setWorkplanMode(true);
          }}>
            <Typography color={'black'} textTransform={'capitalize'} sx={{ cursor: 'pointer', }} fontWeight={600}>{'<'} {executedData?.WORK_PLAN_NAME ?? 'Workplan'} </Typography>
          </Button>



        }
        {executedData && !workplanMode &&
          (<Box display={'flex'} alignItems={'center'}>
            <Typography label="Summary Report" >Summary Report</Typography>
            {detailed && <Typography label="Detailed Report" > {'>'} Detailed Report</Typography>}
          </Box>)}
      </Box>
      <Card sx={{ maxWidth: '93vw', overflow: 'scroll' }}>
        {
          workplanMode ?
            <WorkpanReportList setWorkplanMode={setWorkplanMode} />
            :
            <SummaryWorkpanReport detailed={detailed} setDetailed={setDetailed} />

        }



      </Card >
    </Box>
  )
}

export default WorkpanReport