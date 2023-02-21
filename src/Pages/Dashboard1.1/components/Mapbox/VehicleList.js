import * as React from 'react';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { DirectionsCar } from '@mui/icons-material';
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
              <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show All</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide All</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box maxWidth={'100%'}>
            <AccordionDetails>
              <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

                <DirectionsCar />
                <Typography fontSize={'small'} >Vehicle List {'(4)'}</Typography>
                <FormGroup>
                  <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                    <Typography fontSize={'small'} >Show All</Typography>

                  } />
                </FormGroup>
                <FormGroup>
                  <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                    <Typography fontSize={'small'} >Hide All</Typography>

                  } />
                </FormGroup>
              </Box>
              <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

                <Typography fontSize={'small'} >Vehicle 1</Typography>
                <Typography fontSize={'small'} >ON ROUTE</Typography>
                <FormGroup>
                  <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                    <Typography fontSize={'small'} >Show</Typography>

                  } />
                </FormGroup>
                <FormGroup>
                  <FormControlLabel control={<Checkbox color={'success'} defaultChecked />} label={
                    <Typography fontSize={'small'} >Hide</Typography>

                  } />
                </FormGroup>
              </Box>
            </AccordionDetails>
          </Box>
        </AccordionDetails>
      </Accordion>

    </div>
  );
}