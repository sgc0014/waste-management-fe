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
import CustomCheckbox from '@/Components/CustomCheckbox';


export default function VehicleList({
}) {

  const { container: { total, containerlist: containersList }, searchType } = useSelector((state) => state.mapReducer);

  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1)
  const [search, setSearch] = React.useState('')









  const handleFilter = (searchValue) => {
    dispatch(onFetchContainerStart(searchValue, page, (page - 1) * 10, searchType))



  }

  return (
    <div>
      <FilterHeader handleFilter={handleFilter} />

      <VehicleCollapse page={page} setPage={setPage} city={city} data={containersList} total={total} type={searchType}
        search={search} setSearch={setSearch}
      />



    </div>
  );
}

export const VehicleCollapse = ({ data, city, page, total, type, setType, search, setSearch }) => {
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = React.useState(false);


  const handlePagination = (e, value) => {
    console.log("value", value)
    dispatch(onFetchContainerStart(city, value - 1, 10, type))

  }


  const filteredData = data.filter(el => !!search.length
    ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) || el?.name?.toLowerCase()?.includes(search?.toLowerCase()) || el?.container_id?.toLowerCase()?.includes(search?.toLowerCase()) || el?.sensor_id?.toLowerCase()?.includes(search?.toLowerCase())
    : true
  )
  const handleClickContainer = (data) => {
    setOpenDialog(data)
  }

  const handleChangeType = (newType) => {
    dispatch(setAllFilter({ searchType: newType }))

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType))

  }
  return (
    <Box>
      <Detail openDialog={openDialog} setOpenDialog={setOpenDialog} noBtn={true} />
      <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} pt={'30px'} >
        <TextField
          sx={{
            maxWidth: "241px", mr: '10px', width: '50%'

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
              borderRadius: '7px'
            },
          }}

        />
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-around'}>

          <FormGroup>
            <FormControlLabel control={<CustomCheckbox checked={type === 'All'} onChange={() => { handleChangeType('All') }} />} label={
              <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >ALL</Typography>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel control={<CustomCheckbox checked={type === 'online'} onChange={() => { handleChangeType('online') }} />} label={
              <Box display={'flex'} gap={'2px'} alignItems={'center'}>
                <img src={onlineContainer} alt="logo-img" />
                <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                  ONLINE</Typography>
              </Box>


            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel control={<CustomCheckbox color={'success'} checked={type === 'offline'} onChange={() => {
              handleChangeType('offline')
            }} />} label={
              <Box display={'flex'} gap={'2px'} alignItems={'center'}>
                <img src={offlineContainer} alt="logo-img" />
                <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                  OFFLINE</Typography>
              </Box>
            } />
          </FormGroup>
        </Box>


      </Box>
      <Box maxHeight={'70vh'} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={'asc'}>
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Container Id
                </Typography>
              </TableCell>
              <TableCell sortDirection={'asc'}>
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Sensor Id
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Location
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Fulless
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Last serviced time
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData && filteredData?.map(data => (
              <TableRow hover onClick={() => handleClickContainer(data)}>
                <TableCell key={data?.container_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={data?.is_online ? onlineContainer : offlineContainer} alt="logo-img" />
                    <Typography fontSize={'small'} >{data?.container_id ?? ''}</Typography>
                  </Box>
                </TableCell>
                <TableCell key={data?.sensor_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={data?.is_online ? onlineContainer : offlineContainer} alt="logo-img" />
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
      {/* <Box display={'flex'} justifyContent={'center'} p={'20px 0'} margin={'0 auto'}>

        <Pagination onChange={handlePagination} size={'small'} count={Math.ceil(total / 10)} variant="outlined" color="primary" />

      </Box> */}
    </Box>)
}

