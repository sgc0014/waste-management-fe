import { FilterAlt, Search } from '@mui/icons-material';
import { Box, Button, FormControlLabel, FormGroup, InputAdornment, MenuItem, Select, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyledCheckbox } from '../../../../Components/StyledCheckbox';
import { filterStart, onFetchContainerStart, onFetchWorkplanStart, setAllFilter } from '../../../../Redux/Action/mapAction';
import containerSvg from '../../../../assets/images/container.svg';
import offlineContainer from '../../../../assets/images/offlineContainer.svg';
import offlineLift from '../../../../assets/images/offlineLift.svg';
import offlineVehicle from '../../../../assets/images/offlineVehicle.svg';
import onlineContainer from '../../../../assets/images/onlineContainer.svg';
import onlineLift from '../../../../assets/images/onlineLift.svg';
import onlineVehicle from '../../../../assets/images/onlineVehicle.svg';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Detail from '../../../../Components/WorkplanDetail';
import moment from 'moment';
import FilterHeader from './FilterHeader';


export default function WorkplanList() {
  const { workplan: { workplanlist: workplanList, total } } = useSelector((state) => state.mapReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1)
  const [type, setType] = React.useState('All');
  const [search, setSearch] = React.useState('')




  const handleChange = (panel) => (event, newExpanded) => {
    //block checkbox from triggering expand value
    if (event?.target?.checked === undefined) {
      setExpanded(newExpanded ? panel : false);
    }
  };

  const handleFilter = (searchValue) => {
    setCity(searchValue)
    dispatch(onFetchWorkplanStart(searchValue, page, (page - 1) * 10))

  }

  return (
    <div>
      <FilterHeader handleFilter={handleFilter} />

      <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Results:</Typography>
        <Typography fontSize={'small'}> 4 Vehicles | 4 Vehicle Lifts | 4</Typography>


      </Box>
      <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Country:</Typography>
        <Typography fontSize={'small'}> Israel</Typography>


      </Box>


      <WorkplanListTable page={page} setPage={setPage} total={total} city={city} data={workplanList ? workplanList : []}
        type={type} setType={setType}
        search={search} setSearch={setSearch}
      />



    </div>
  );
}

const WorkplanListTable = ({ data, city, page, total, type, setType, search, setSearch }) => {
  const dispatch = useDispatch()

  const [openDialog, setOpenDialog] = React.useState(false);


  const isOnline = (data) => (!!data?.latitude);

  const filteredData = data && data.filter(el => !!search.length
    ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) || el?.name?.toLowerCase()?.includes(search?.toLowerCase())
    : true
  )
  const handleClickWorkplan = (data) => {
    setOpenDialog(data)
  }

  const handlePagination = (e, value) => {
    dispatch(onFetchWorkplanStart(city, page, (value - 1) * 10))
  }

  const handleChangeType = (newType) => {
    dispatch(onFetchWorkplanStart(city, page, (page - 1) * 10, newType))
    setType(newType)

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
          <FormControlLabel control={<StyledCheckbox checked={type === 'All'} onChange={() => { handleChangeType('All') }} />} label={
            <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >Active</Typography>

          } />
        </FormGroup>
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox checked={type === 'online'} onChange={() => { handleChangeType('online') }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={onlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                Done</Typography>
            </Box>


          } />
        </FormGroup>
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox color={'success'} checked={type === 'offline'} onChange={() => {
            handleChangeType('offline')
          }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={offlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                In Progress</Typography>
            </Box>
          } />
        </FormGroup>
        <FormGroup>
          <FormControlLabel control={<StyledCheckbox color={'success'} checked={type === 'offline'} onChange={() => {
            setType('offline')
          }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={offlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                End</Typography>
            </Box>
          } />
        </FormGroup>
      </Box>
      <Box maxHeight={'400px'} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={'asc'}>Workplan name</TableCell>
              <TableCell align="left">Assign To Driver</TableCell>
              <TableCell align="left">Assign To Vehicle</TableCell>
              <TableCell align="left">Results</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData && filteredData?.map(data => (
              <TableRow hover onClick={() => handleClickWorkplan(data)} >
                {console.log('filteredData', filteredData)}
                <TableCell key={data?.sensor_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={isOnline(data) ? onlineContainer : offlineContainer} alt="logo-img" />
                    <Typography fontSize={'small'} >{data?.name ?? ''}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  -
                </TableCell>
                <TableCell>
                  -
                </TableCell>
                <TableCell>
                  80%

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

