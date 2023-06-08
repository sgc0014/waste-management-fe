import CustomCheckbox from '@/Components/CustomCheckbox';
import { Search } from '@mui/icons-material';
import { Box, FormControlLabel, FormGroup, InputAdornment, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Detail from '../../../../Components/WorkplanDetail';
import { onFetchWorkplanStart, setAllFilter } from '../../../../Redux/Action/mapAction';
import onlineDump from '../../../../assets/images/onlineDump.svg';
import offlineDump from '../../../../assets/images/offlineDump.svg';
import dumpTruck from '../../../../assets/images/dumpTruck.svg';
import FilterHeader from './FilterHeader';
import FilterCalendar from './FilterCalendar';

const OfflineTruck = () => {
  return (
    <Box width={'15px'} borderRadius={'4px'} height={'15px'} display={'flex'} alignItems={'center'} justifyContent={'center'} sx={{ background: '#EF0C1A' }}>
      <img src={dumpTruck} />
    </Box>
  )
}
const OnlineTruck = () => {
  return (
    <Box width={'15px'} borderRadius={'4px'} height={'15px'} display={'flex'} alignItems={'center'} justifyContent={'center'} sx={{ background: '#41C76D' }}>
      <img src={dumpTruck} />
    </Box>
  )
}
export default function TruckWeightList({ setTruckWeightList,
  truckWeightList }) {

  const { workplan: { workplanlist: workplanList, total, }, workplanSearchType, workplanSearchValue } = useSelector((state) => state.mapReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch()

  const workplanType = [

    { value: 'online', label: 'ONLINE', color: '#41C76D' },//workplan executed
    { value: 'offline', label: 'OFFLINE', color: '#EF0C1A' },//workplan ended
  ]
  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1)
  const [search, setSearch] = React.useState('')




  return (
    <div>
      <Box
        p={'10px'}

      >
        <Typography fontSize={'14px'}>Truck Weight List</Typography>

      </Box>
      <FilterHeader />
      <Box p={'18px 0'} display={'flex'} alignItems={'center'} justifyContent={'flex-start'}>


        <FilterCalendar />
      </Box>

      <TruckWeightListTable workplanType={workplanType} page={page} setPage={setPage} total={total} city={city} data={workplanList ? workplanList : []}
        type={workplanSearchType}
        search={workplanSearchValue} setSearch={setSearch}
      />



    </div>
  );
}

const TruckWeightListTable = ({ data, city, page, total, type, search, setSearch, workplanType }) => {
  const dispatch = useDispatch()

  const [openDialog, setOpenDialog] = React.useState(false);


  const isOnline = (data) => (!!data?.latitude);

  const filteredData = data && data.filter(el => !!search.length
    ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) || el?.name?.toLowerCase()?.includes(search?.toLowerCase())
    : true
  )
  const handleClickWorkplan = (data) => {
    dispatch(setAllFilter({
      selectedWorkplan: data,
      resetWorkplan: data
    }))

    setOpenDialog(data)
  }

  const handlePagination = (e, value) => {
    dispatch(onFetchWorkplanStart(city, page, 10, type))
  }

  const handleChangeType = (newType) => {
    dispatch(onFetchWorkplanStart(city, page, 10, newType))
    dispatch(setAllFilter({ workplanSearchType: newType }))

  }

  const handleSearch = (value) => {
    dispatch(setAllFilter({ workplanSearchValue: value }))

    dispatch(onFetchWorkplanStart(city, page, 10, type, value))


  }
  const getAssignedToDriver = (selectedWorkplan) => {
    if (selectedWorkplan?.is_active === 'driver') {
      return (selectedWorkplan && selectedWorkplan.drivers) ? selectedWorkplan.drivers.map(el => {
        return `${el?.first_name} ${el?.last_name}`
      }).join(', ')
        : '-'
    }
    return '-'

  }
  const getAssignedToVehicle = (selectedWorkplan) => {
    if (selectedWorkplan?.is_active !== 'driver') {
      return (selectedWorkplan && selectedWorkplan.vehicles) ? selectedWorkplan.vehicles.map(el => {
        return `${el?.licence_plate}`
      }).join(', ')
        : '-'
    }
    return '-'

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
          onChange={(e) => handleSearch(e.target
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
        <FormGroup>
          <FormControlLabel control={<CustomCheckbox checked={type === 'All'} onChange={() => { handleChangeType('All') }} />} label={
            <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >ALL</Typography>

          } />
        </FormGroup>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-around'}>

          {workplanType.map(data => (
            <FormGroup>
              <FormControlLabel control={<CustomCheckbox checked={type === data?.value} onChange={() => {
                if (type === data?.value) {
                  handleChangeType('All')
                  return
                }
                handleChangeType(data?.value)
              }} />} label={
                <Box display={'flex'} alignItems={'center'} gap={'5px'} >

                  {/* <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '10px', color: data?.color }} >{data?.label}
                  </Typography> */}
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    {data?.value === 'online' ? < OnlineTruck /> : <OfflineTruck />
                    }
                    {/* <Typography fontSize={'small'} >{data?.label ?? ''}</Typography> */}
                    <Typography color={'grey.main'} fontSize={'small'} >{(data?.value === 'online' ? 'ONLINE' : 'OFFLINE') ?? 'OFFLINE'}</Typography>
                  </Box>

                </Box>

              } />
            </FormGroup>

          ))}
        </Box>

      </Box>
      <Box maxHeight={'700px'} sx={{ overflowX: 'auto', mt: '10px' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={'asc'}>
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Truck Weight ID
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Location
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Fullness
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={'12px'} sx={{ color: '#707070' }} >
                  Last serviced time
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead >
          <TableBody>
            {/* {filteredData && filteredData?.map(data => (
              <TableRow hover onClick={() => handleClickWorkplan(data)} >
                {console.log('filteredData', filteredData)}
                <TableCell key={data?.sensor_id}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <img src={isOnline(data) ? onlineDump : offlineDump} alt="logo-img" />
                  </Box>
                </TableCell>
                <TableCell>
                  {getAssignedToDriver(data) ?? '-'}
                </TableCell>
                <TableCell>
                  {getAssignedToVehicle(data) ?? '-'}

                </TableCell>
                <TableCell>
                  {data?.result ?? '-'}

                </TableCell>
              </TableRow>
            ))} */}
          </TableBody>
        </Table >
      </Box >
      {/* <Box display={'flex'} justifyContent={'center'} p={'20px 0'} margin={'0 auto'}>

        <Pagination onChange={handlePagination} size={'small'} count={Math.ceil(total / 10)} variant="outlined" color="primary" />


      </Box> */}
    </Box >)
}

