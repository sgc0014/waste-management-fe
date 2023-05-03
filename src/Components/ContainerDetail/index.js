import { DeleteOutline } from '@mui/icons-material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Divider, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import PropTypes from 'prop-types';
import * as React from 'react';
import { Card } from 'react-bootstrap';




const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#1C1536',
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 400
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#CECCDB',
  fontSize: '14px',

}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#707070',
  fontSize: '11px',

}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#363636',
  fontSize: '12px',
  fontWeight: 500

}));
function SimpleDialog(props) {
  const { onClose, open, openDialog: containerData } = props;

  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  const rows = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
    { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
  ];

  const columns = [
    { field: 'Time of reading', headerName: 'Time of reading', width: 90 },
    { field: 'Fill level', headerName: 'Fill level', width: 90 },


  ];
  return (
    <Dialog components={'card'} onClose={handleClose} open={open}>
      <Card>
        <Box p={'20px 30px'} display={'flex'} gap={'15px'} alignItems={'center'}>
          <Box width={'315px'} >
            <Box pb={'30px'}>

              <Typography>Container details</Typography>
            </Box>
            <Box>
              <Box display={'flex'} mb={'10px'} alignItems={'center'}>
                <DeleteOutline /> <StyledTypo>
                  {containerData?.container_id ?? '-'}

                </StyledTypo>
              </Box>
              <Box display={'flex'} alignItems={'center'} >
                <LocationOnIcon /> <StyledTypo>
                  {containerData?.CONTAINER_ADDRESS ?? '-'}

                </StyledTypo>
              </Box>
            </Box>

            <Box mt={'20px'}>
              <Box display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Fullness
                </StyledTypo1>
                <StyledTypo2 sx={{ color: theme => containerData?.ACTUAL_VOLUME >= 90 ? theme.palette.error.main : containerData?.ACTUAL_VOLUME === 0 ? '#1CB000' : '#FFBC51' }}>
                  {Math.round(containerData?.ACTUAL_VOLUME)}%

                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Last serviced time
                </StyledTypo1>
                <StyledTypo2 >
                  {moment(containerData?.CREATED_AT_DATE).format('LT ddd, MMM DD') ?? '-'}
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Last updated
                </StyledTypo1>
                <StyledTypo2 >
                  {moment(containerData?.LAG_CREATED_AT).format('LT ddd, MMM DD') ?? '-'}

                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Container type
                </StyledTypo1>
                <StyledTypo2 >
                  {containerData?.CONTAINER_TYPE ?? '-'}

                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Full Alarm
                </StyledTypo1>
                <StyledTypo2 >
                  {containerData?.FULL_ALARM_THRESHOLD ?? '-'}

                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Empty Alarm
                </StyledTypo1>
                <StyledTypo2 >
                  {containerData?.EMPTY_ALARM_THRESHOLD ?? '-'}%

                </StyledTypo2>
              </Box>

              {/* <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Sampling interval
                </StyledTypo1>
                <StyledTypo2 >
                  15 min.
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Reporting interval
                </StyledTypo1>
                <StyledTypo2 >
                  18 hours
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Route profile
                </StyledTypo1>
                <StyledTypo2 >
                  Driving
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Mandatory pickup on
                </StyledTypo1>
                <StyledTypo2 >
                  N/A
                </StyledTypo2>
              </Box> */}
            </Box>
          </Box>
          <Box width={'350px'} >
            <Box pb={'30px'}>

            </Box>
            <Box>
              {/* <TimeSeriesGraph /> */}
              <div >
                <Box display={'flex'} alignItems={'center'} >
                  <Box width={'33%'}><StyledTypo3>Time of reading</StyledTypo3></Box>
                  <Box width={'33%'}><StyledTypo3>Fill level</StyledTypo3></Box>
                  <Box width={'33%'}><StyledTypo3>Temperature</StyledTypo3></Box>


                </Box>
                <Box pt={'10px'} display={'flex'} alignItems={'center'} >

                  <Box width={'33%'}><StyledTypo2>16:20 ri, Jan 28</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>100%</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>- 20 C</StyledTypo2></Box>
                </Box>
                <Divider />
                <Box pt={'10px'} display={'flex'} alignItems={'center'} >

                  <Box width={'33%'}><StyledTypo2>16:20 ri, Jan 28</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>100%</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>- 20 C</StyledTypo2></Box>
                </Box>
                <Divider />  <Box pt={'10px'} display={'flex'} alignItems={'center'} >

                  <Box width={'33%'}><StyledTypo2>16:20 ri, Jan 28</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>100%</StyledTypo2></Box>
                  <Box width={'33%'}><StyledTypo2>- 20 C</StyledTypo2></Box>
                </Box>
                <Divider />
              </div>
            </Box>


          </Box>

        </Box>
      </Card>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Detail({ openDialog, setOpenDialog, noBtn = false }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (setOpenDialog) {

      setOpen(openDialog)
    }
  }, [openDialog])

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setOpenDialog && setOpenDialog(false)
  };

  return (
    <div>
      {!noBtn && <Button onClick={handleClickOpen} color="secondary" variant='contained'>See more</Button>}
      <SimpleDialog
        openDialog={openDialog}
        open={open}
        onClose={handleClose}
      />
    </div>
  );
}