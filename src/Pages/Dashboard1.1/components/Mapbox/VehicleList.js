import * as React from 'react';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Delete, DirectionsCar, LocationOn } from '@mui/icons-material';
import { Box, Checkbox, FormControlLabel, FormGroup } from '@mui/material';

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&:before': {
    display: 'none',
  },
  backgroundColor:
    'transparent',
  border: 'none',
  boxShadow: 'none'


}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    'transparent',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)',
  },
  // '& .MuiAccordionSummary-content': {
  //   marginLeft: theme.spacing(1),
  // },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  background: 'transparent',
  boxShadow: 'none'
}));

export default function VehicleList() {
  const [expanded, setExpanded] = React.useState('panel1');

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <div>
      <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
        <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
          <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

            <DirectionsCar />
            <Typography fontSize={'small'} >Vehicle List {'(4)'}</Typography>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show All</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide All</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 1</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 2</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >OFFLINE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >PARKED</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 3</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
        <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
          <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

            <LocationOn />
            <Typography fontSize={'small'} >Vehicle Lift {'(44)'}</Typography>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show All</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide All</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 1</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 2</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >OFFLINE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >PARKED</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 3</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
        <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
        
          <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

            <Delete />
            <Typography fontSize={'small'} >Containers {'(4)'}</Typography>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show All</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide All</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 1</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 2</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >OFFLINE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >PARKED</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Vehicle 3</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionDetails>
      </Accordion>

    </div>
  );
}