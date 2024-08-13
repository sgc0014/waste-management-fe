import { Close } from '@mui/icons-material';
import { Box, Grid, IconButton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import PropTypes from 'prop-types';
import * as React from 'react';
import { Card } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import onlineDump from '../assets/images/onlineDump.svg';
import offlineDump from '../assets/images/offlineDump.svg';
import { setAllFilter } from '@/Redux/Action/mapAction';
import momentTz from 'moment-timezone'
import { useTranslation } from 'react-i18next';



function SimpleDialog(props) {
  const { onClose, open: data, openDialog: setOpenDialog } = props;
  const {t:translate} = useTranslation()

  const isOnline = (data) => (!!data?.latitude);



  return (
    <Dialog components={'card'} PaperProps={{
      style: { maxWidth: '1300px' }
    }} onClose={onClose} open={data}>
      <Card style={{ maxWidth: '1300px', overflow: 'hidden', padding: '25px 5px', position: 'relative' }}>
        <Grid container spacing={1}>

          <Box maxHeight={'700px'} sx={{ overflowX: 'auto', mt: '10px' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sortDirection={'asc'}>
                    <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                      {translate("Truck Weight ID")}
                    </Typography>
                  </TableCell>

                  <TableCell align="left">
                    <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                      {translate("Net")}
                    </Typography>
                  </TableCell>
                  <TableCell align="left">
                    <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                      {translate("Gross")}
                    </Typography>
                  </TableCell>
                  <TableCell align="left">
                    <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                      {translate("Update time")}
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead >
              <TableBody>
                {data?.truckDataList && data?.truckDataList.map(el => (
                  <TableRow >
                    <TableCell key={el?.SENSOR_WEIGHT_ID}>
                      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                        <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                          {el?.SENSOR_WEIGHT_ID ?? '-'}</Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      {el?.WEIGHT_DATA_NET ?? ''}


                    </TableCell>
                    <TableCell>
                      {el?.WEIGHT_DATA_GROSS ?? ''}


                    </TableCell>
                    <TableCell>
                      {el?.TRUCK_UPDATE_TIME ?
                        momentTz.utc(el?.TRUCK_UPDATE_TIME, "DD/MM/YY HH:mm").tz("Israel").format("YYYY/MM/DD HH:mm")

                        : "-"}
                    </TableCell>
                  </TableRow>
                ))

                }

              </TableBody>
            </Table >
          </Box >

          <Box position={'absolute'} top={'2px'} right={'10px'}>

            <IconButton onClick={onClose}>
              <Close sx={{ fill: '#000' }} fontSize={'small'} />
            </IconButton>
          </Box>

        </Grid>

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
  const dispatch = useDispatch()

  React.useEffect(() => {
    if (setOpenDialog) {

      setOpen(openDialog)
    }
  }, [openDialog])

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(null);
    setOpenDialog && setOpenDialog(false)




  };
  console.log(open)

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