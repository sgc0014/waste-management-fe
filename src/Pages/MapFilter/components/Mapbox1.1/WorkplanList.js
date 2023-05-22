import { Search } from '@mui/icons-material';
import { Box, FormControlLabel, FormGroup, InputAdornment, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyledCheckbox } from '../../../../Components/StyledCheckbox';
import Detail from '../../../../Components/WorkplanDetail';
import { onFetchWorkplanStart, setAllFilter } from '../../../../Redux/Action/mapAction';
import offlineContainer from '../../../../assets/images/offlineContainer.svg';
import onlineContainer from '../../../../assets/images/onlineContainer.svg';
import FilterHeader from './FilterHeader';
import { debounce } from 'lodash';
import moment from 'moment';


export default function WorkplanList() {
  const { workplan: { workplanlist: workplanList, total, }, workplanSearchType, workplanSearchValue } = useSelector((state) => state.mapReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch()

  const workplanType = [
    { value: 'open', label: 'Active' },//workplan executed
    { value: 'active', label: 'In progress' },//workplan currently in_progress
    { value: 'completed', label: 'End' },//workplan ended
    { value: 'in_active', label: 'Inactive' },//workplan not scheduled for today or not executed
  ]
  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1)
  const [search, setSearch] = React.useState('')




  return (
    <div>
      <FilterHeader />


      <WorkplanListTable workplanType={workplanType} page={page} setPage={setPage} total={total} city={city} data={workplanList ? workplanList : []}
        type={workplanSearchType}
        search={workplanSearchValue} setSearch={setSearch}
      />



    </div>
  );
}

const WorkplanListTable = ({ data, city, page, total, type, search, setSearch, workplanType }) => {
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
    const finalDayWeekMonth = data?.day_week_month && !!data?.day_week_month.length ?
      JSON.parse(data?.day_week_month).map(el => {
        // "'Sunday'" => 'Sunday'
        return el.replace(/^'|'$/g, "");

      }) : ['Sunday']
    dispatch(setAllFilter({

      selectedWorkplan: {
        ...data,
        selectedCity: (data?.city_list ? data?.city_list.split(',') : []) ?? [],
        selectedZone: (data?.zone_list
          ? data?.zone_list
            .split(',') : []) ?? [],
        selectedLocation: (data?.location_list ? data?.location_list.split(',') : []) ?? [],
        selectedContainers: (data?.container_id ? data?.container_id.split(',') : []) ?? [],
        selectedVehicle: (data?.selectedVehicle ? data?.selectedVehicle.split(',') : []) ?? [],
        "start_date": data?.start_date.split('T')[0] ?? moment().format('YYYY-MM-DD'),
        "start_time": {
          hours: data.start_time?.split('T')[1]?.split(':')[0] ?? '12',
          minutes: data.start_time?.split('T')[1]?.split(':')[1] ?? '00',
          type: data.start_time_type ?? 'am',

        },
        "repeat": data?.repeat ?? 'daily',
        "period": data?.period ?? 3,
        "day_week_month": finalDayWeekMonth ?? ['Sunday'],
        "containers_quote": (data?.containers_quote ? Number(data?.containers_quote) : 0) ?? 0,
        "name": data?.name ?? 'Workplan ',
        "type": data?.type ?? "container",
        "lifts_quote": (data?.lifts_quote ? Number(data?.lifts_quote) : 0) ?? 0,
        "bins_quote": (data?.bins_quote ? Number(data?.bins_quote) : 0) ?? 0,
        "disposal_city": (data?.disposal_city ? data?.disposal_city.split(',') : []) ?? [],
        "disposal_vehicle": (data?.disposal_vehicle ? data?.disposal_vehicle.split(',') : []) ?? [],
        "disposal_zone": (data?.disposal_zone
          ? data?.disposal_zone
            .split(',') : []) ?? [],
        "driver": data?.driver_id ?? null,
        "activeDriver": data?.driver ?? null,
        "drivers": data?.drivers ?? null,
        "vehicles": (data?.vehicles && data?.vehicles.map(el => el?.licence_plate)) ?? null,
        "assignedVechile": data?.vehicles ?? null,
        driversData: data?.drivers,
        custom_full_alarm: (data?.custom_full_alarm && data?.custom_full_alarm) ? Number(data?.custom_full_alarm) : null,
        "container_alarm": (data?.container_alarm ? data?.container_alarm.split(',').map(el => {
          //" 'test' " ==> 'test'
          return el.replace(/^'|'$/g, "");
        }) : ['FULL_ALARM']) ?? "Offline"


      }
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
            },
          }}

        />
        {workplanType.map(data => (
          <FormGroup>
            <FormControlLabel control={<StyledCheckbox checked={type === data?.value} onChange={() => {
              if (type === data?.value) {
                handleChangeType('All')
                return
              }
              handleChangeType(data?.value)
            }} />} label={
              <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >{data?.label}</Typography>

            } />
          </FormGroup>

        ))}

        {/* <FormGroup>
          <FormControlLabel control={<StyledCheckbox color={'success'} checked={type === 'offline'} onChange={() => {
            setType('offline')
          }} />} label={
            <Box display={'flex'} gap={'2px'} alignItems={'center'}>
              <img src={offlineContainer} alt="logo-img" />
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '10px' }} >
                End</Typography>
            </Box>
          } />
        </FormGroup> */}
      </Box>
      <Box maxHeight={'700px'} sx={{ overflowX: 'auto' }}>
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

