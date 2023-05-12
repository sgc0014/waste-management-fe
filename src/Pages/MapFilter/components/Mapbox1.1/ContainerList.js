import { FilterAlt, Search } from '@mui/icons-material';
import { Box, Button, FormControlLabel, FormGroup, InputAdornment, MenuItem, Select, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyledCheckbox } from '../../../../Components/StyledCheckbox';
import { filterStart, onFetchContainerStart, setAllFilter } from '../../../../Redux/Action/mapAction';
import containerSvg from '../../../../assets/images/container.svg';
import offlineContainer from '../../../../assets/images/offlineContainer.svg';
import offlineLift from '../../../../assets/images/offlineLift.svg';
import offlineVehicle from '../../../../assets/images/offlineVehicle.svg';
import onlineContainer from '../../../../assets/images/onlineContainer.svg';
import onlineLift from '../../../../assets/images/onlineLift.svg';
import onlineVehicle from '../../../../assets/images/onlineVehicle.svg';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Detail from '../../../../Components/ContainerDetail';
import moment from 'moment';
import FilterHeader from './FilterHeader';


export default function VehicleList({ newVechiles, setNewVechiles,
  setVechilesList,
  vechilesList,
  containersList,
  setContainersList
}) {
  const { selectedVechile, vechiles, container: { containerlist, total } } = useSelector((state) => state.mapReducer);

  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1)






  const handleChange = (panel) => (event, newExpanded) => {
    //block checkbox from triggering expand value
    if (event?.target?.checked === undefined) {
      setExpanded(newExpanded ? panel : false);
    }
  };
  const handleShowAll = (showAll) => {

    if (showAll) {
      dispatch(setAllFilter({
        selectedVechile: []
      }))
      dispatch(filterStart())
    } else {
      dispatch(setAllFilter({
        selectedVechile: vechiles
      }))
      dispatch(filterStart())
    }

  }


  const handleFilter = (searchValue) => {
    setCity(searchValue)
    dispatch(onFetchContainerStart(searchValue, page, (page - 1) * 10))

  }

  return (
    <div>
      <FilterHeader handleFilter={handleFilter} />
      {/* <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Results:</Typography>
        <Typography fontSize={'small'}> 4 Vehicles | 4 Vehicle Lifts | 4</Typography>


      </Box>
      <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Country:</Typography>
        <Typography fontSize={'small'}> Israel</Typography>


      </Box> */}
      {console.log("containersList", containersList)}

      <VehicleCollapse page={page} setPage={setPage} city={city} data={containersList} total={total} />



    </div>
  );
}

export const VehicleCollapse = ({ data, city, page, total }) => {
  const dispatch = useDispatch()

  const [openDialog, setOpenDialog] = React.useState(false);

  const [type, setType] = React.useState('All');
  const [search, setSearch] = React.useState('')

  const handlePagination = (e, value) => {
    dispatch(onFetchContainerStart(city, page, (value - 1) * 10))
  }




  const isOnline = (data) => (!!data?.latitude);
  const filteredData = data.filter(el => type === 'All' ? true :
    type === 'Online' ? isOnline(el) : !isOnline(el)).filter(el => !!search.length
      ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) || el?.name?.toLowerCase()?.includes(search?.toLowerCase()) || el?.container_id?.toLowerCase()?.includes(search?.toLowerCase()) || el?.sensor_id?.toLowerCase()?.includes(search?.toLowerCase())
      : true
    )
  const handleClickContainer = (data) => {
    setOpenDialog(data)
  }
  return (
    <Box>
      <Detail openDialog={openDialog} setOpenDialog={setOpenDialog} noBtn={true} />
      <Box display={'flex'} alignItems={'center'} justifyContent={'space-around'} pt={'30px'} >
        <TextField
          sx={{
            maxWidth: "160px", mr: '10px',

          }}
          value={search}
          onChange={(e) => setSearch(e.target
            .value)}
          variant="outlined"
          placeholder="Search"
          InputProps={{
            startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
            style: {
              height: "35px",
            },
          }}

        />
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox checked={type === 'All'} onChange={() => { setType('All') }} />} label={
            <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >ALL</Typography>

          } />
        </FormGroup>
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox checked={type === 'Online'} onChange={() => { setType('Online') }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={onlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                ONLINE</Typography>
            </Box>


          } />
        </FormGroup>
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox color={'success'} checked={type === 'Offline'} onChange={() => {
            setType('Offline')
          }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={offlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                OFFLINE</Typography>
            </Box>
          } />
        </FormGroup>
      </Box>
      <Box maxHeight={'400px'} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={'asc'}>Container Id</TableCell>
              <TableCell sortDirection={'asc'}>Sensor Id</TableCell>
              <TableCell align="left">Location</TableCell>
              <TableCell align="left">Fulless</TableCell>
              <TableCell align="left">Last serviced time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData && filteredData?.map(data => (
              <TableRow hover onClick={() => handleClickContainer(data)}>
                {console.log('filteredData', filteredData)}
                <TableCell key={data?.container_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={isOnline(data) ? onlineContainer : offlineContainer} alt="logo-img" />
                    <Typography fontSize={'small'} >{data?.container_id ?? ''}</Typography>
                  </Box>
                </TableCell>
                <TableCell key={data?.sensor_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={isOnline(data) ? onlineContainer : offlineContainer} alt="logo-img" />
                    <Typography fontSize={'small'} >{data?.sensor_id ?? ''}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  {data?.CONTAINER_ADDRESS ?? '-'}
                </TableCell>
                <TableCell>
                  {Math.round(data?.ACTUAL_VOLUME) ?? '-'}%

                </TableCell>
                <TableCell>
                  {moment(data?.CREATED_AT_DATE).format('LT ddd, MMM DD') ?? '-'}


                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
      <Box display={'flex'} justifyContent={'center'} p={'20px 0'} margin={'0 auto'}>

        <Pagination onChange={handlePagination} size={'small'} count={Math.ceil(total / 10)} variant="outlined" color="primary" />

      </Box>
    </Box>)
}

