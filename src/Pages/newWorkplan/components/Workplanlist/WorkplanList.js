import {
  Box,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Pagination,
  PaginationItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled
} from '@mui/material'

import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'

import { getWorkplanType } from '@/Helper'
import { Check, Favorite, FavoriteBorder, MoreVert } from '@mui/icons-material'
import { useState } from 'react'
import del from '@/assets/images/del.svg'
import exec from '@/assets/images/exec.svg'
import view from '@/assets/images/view.svg'
import { executeWorkplanSave, onSelectCurrentWorkplan, setWorkplanAllFilter, workplanDashboardDelete } from '@/Redux/Action/workplanAction'


const StyledTypo = styled(props => {
  const { ...other } = props
  return <Typography {...other} />
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 600
}))
const StyledBox = styled(props => {
  const { ...other } = props
  return <Typography {...other} />
})(({ theme }) => ({
  borderRadius: '50%',
  width: '40px',
  height: '40px',
  border: '1px solid #BFC0CC',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}))
const StyledTypo1 = styled(props => {
  const { active, ...other } = props
  return <Typography {...other} />
})(({ theme, active }) => ({
  fontSize: '14px',
  textDecoration: 'underline'
}))
const StyledTypo2 = styled(props => {
  const { ...other } = props
  return <Typography {...other} />
})(({ theme }) => ({
  fontSize: '14px'
}))
const StyledFormControlLabel = styled(props => {
  const { ...other } = props
  return <FormControlLabel {...other} />
})(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between'
}))

function WorkplanList({ handleSelectWorkplan, handleChange }) {
  const {
    searchWorkplanList: workplanList,
    totalPage,
    page,
    selectedWorkplan
  } = useSelector(state => state.workplanReducer)
  const dispatch = useDispatch()


  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 350 }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby='tableTitle'
          size={'medium'}
          key={10}
          stickyHeader
        >
          <TableHead>
            <TableRow>
              <TableCell>
                <StyledTypo> Workplan Name</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo>Customer</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo>City / Area</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo>Last Executed</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo>Status</StyledTypo>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {workplanList &&
              workplanList.map((workplan, i) => (
                <TableRow
                  hover

                  role='checkbox'
                  tabIndex={-1}
                  key={workplan?.id}
                >
                  <TableCell>
                    <Box
                      display='inline-flex'
                      alignItems={'center'}
                      gap={'5px'}
                    >
                      <StyledTypo1
                        color={
                          selectedWorkplan?.id === workplan?.id
                            ? 'success.main'
                            : 'primary'
                        }
                      >
                        {' '}
                        {workplan?.name}
                      </StyledTypo1>
                      {i % 2 === 0 ? (
                        <FavoriteBorder
                          color={
                            selectedWorkplan?.id !== workplan?.id
                              ? 'primary'
                              : 'success'
                          }
                          sx={{ width: '13px', height: '12px' }}
                        />
                      ) : (
                        <Favorite
                          color={
                            selectedWorkplan?.id !== workplan?.id
                              ? 'primary'
                              : 'success'
                          }
                          sx={{ width: '13px', height: '12px' }}
                        />
                      )}
                      {selectedWorkplan?.id === workplan?.id && (
                        <Check color='success' size="small" />
                      )}
                    </Box>
                    <Typography
                      sx={{ fontSize: '11px', color: "rgba('#7E8299',0.6)" }}
                    >
                      Created by{' '}
                      <span style={{ color: '#7E8299' }}>Jonathan</span>
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <StyledTypo2>Customer A</StyledTypo2>
                  </TableCell>

                  <TableCell>
                    <StyledTypo2> {!!workplan?.city_list}</StyledTypo2>
                  </TableCell>
                  <TableCell>
                    <StyledTypo2>
                      {moment(workplan?.last_schedule_date).format(
                        'D MMM YYYY'
                      )}
                    </StyledTypo2>
                  </TableCell>
                  <TableCell>
                    <Status workplan={workplan} dispatch={dispatch} />
                  </TableCell>
                </TableRow>
              ))}
            <TableRow hover role='checkbox' tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {'Workplan 1'}</StyledTypo1>
                <Typography
                  sx={{ fontSize: '11px', color: "rgba('#7E8299',0.6)" }}
                >
                  Created by <span style={{ color: '#7E8299' }}>Jonathan</span>
                </Typography>
              </TableCell>
              <TableCell>
                <StyledTypo2>Customer A</StyledTypo2>
              </TableCell>

              <TableCell>
                <StyledTypo2>City Name</StyledTypo2>
              </TableCell>
              <TableCell>
                <StyledTypo2>{moment().format('YYYY-MM-DD')}</StyledTypo2>
              </TableCell>
              <TableCell>
                <Box
                  p={'10px'}
                  borderRadius={'20px'}
                  sx={{
                    border: theme => `1px solid ${theme.palette.success.main}`,
                    borderRadius: '6px',
                    color: 'success.main',
                    textAlign: 'center'
                  }}
                >
                  Completed
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role='checkbox' tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {'Workplan 1'}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format('YYYY-MM-DD')}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={'10px'}
                  borderRadius={'20px'}
                  sx={{
                    border: theme => `1px solid ${theme.palette.yellow.main}`,
                    borderRadius: '6px',
                    color: 'yellow.main',
                    textAlign: 'center'
                  }}
                >
                  Inactive
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role='checkbox' tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {'Workplan 1'}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format('YYYY-MM-DD')}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={'10px'}
                  borderRadius={'20px'}
                  sx={{
                    border: theme => `1px solid ${theme.palette.violet1.main}`,
                    borderRadius: '6px',
                    color: 'violet1.main',
                    textAlign: 'center'
                  }}
                >
                  In Progress
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role='checkbox' tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {'Workplan 1'}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format('YYYY-MM-DD')}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={'10px'}
                  borderRadius={'20px'}
                  sx={{
                    border: theme => `1px solid ${theme.palette.blue1.main}`,
                    borderRadius: '6px',
                    color: 'blue1.main',
                    textAlign: 'center'
                  }}
                >
                </Box>

              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        pt={'10px'}
        pb={'10px'}
        pr={'10px'}
        display={'flex'}
        justifyContent={'end'}
      >
        <Box>
          <Pagination
            onChange={handleChange}
            renderItem={params => <PaginationItem {...params} size='small' />}
            color='primary'
            count={totalPage}
          />
        </Box>
        {/* <Box display={'flex'} alignItems={'center'} gap={'10px'}>
      <Button variant={'contained'} color="inherit" endIcon={<DownloadIcon />} >Download</Button>
      <Button variant={'contained'} color="success" endIcon={<ShareIcon />} >Share</Button>
    </Box> */}
      </Box>
    </Box >
  )
}

export const Status = ({ workplan, dispatch }) => {

  const [pieGrEl, setAnchorpieGrEl] = useState(null);

  const pieOpen = Boolean(pieGrEl);

  const handlePieClose = () => {
    setAnchorpieGrEl(null);
  };

  return (
    <>
      <Box display={'inline-flex'} gap="5px">
        <Box
          p={'10px'}
          borderRadius={'20px'}
          sx={{
            border: theme =>
              `1px solid ${theme.palette.success.main}`,
            borderRadius: '6px',
            color: 'success.main',
            textAlign: 'center'
          }}
          width={'95px'}
        >
          {workplan?.status
            ? getWorkplanType[workplan?.status] ?? 'open'
            : '-'}
        </Box>
        <IconButton onClick={(event) => setAnchorpieGrEl(event.currentTarget)
        }>
          <MoreVert size="small" />
        </IconButton>
      </Box>


      <Popover
        open={pieOpen}
        anchorEl={pieGrEl}
        onClose={handlePieClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          style: {
            boxShadow: '0px 3px 6px 0px #00000029',
            borderRadius: '5px',
            width: '130px'

          }
        }}
      >

        <Box display={"flex"} flexDirection={"column"}>

          <Box
            display={"flex"}
            flexDirection={'column'}
            gap={"10px"}
            alignItems={"center"}
            p={'5px 10px'}
          >
            <Box
              onClick={() => {
                dispatch(onSelectCurrentWorkplan(workplan, true))
                dispatch(
                  setWorkplanAllFilter({
                    selectedCity:
                      (workplan?.city_list
                        ? workplan?.city_list.split(",")
                        : []) ?? [],
                    selectedZone:
                      (workplan?.zone_list
                        ? workplan?.zone_list.split(",")
                        : []) ?? [],
                    containerGroup:
                      (workplan?.container_group_id
                        ? workplan?.container_group_id
                          .split(",")
                          .map((el) => Number(el))
                        : []) ?? [],
                    selectedLocation:
                      (workplan?.location_list
                        ? workplan?.location_list.split(",")
                        : []) ?? [],
                    selectedContainers:
                      (workplan?.container_id
                        ? workplan?.container_id.split(",")
                        : []) ?? [],
                    selectedVehicle:
                      (workplan?.selectedVehicle
                        ? workplan?.selectedVehicle.split(",")
                        : []) ?? [],
                    start_date:
                      workplan?.start_date.split("T")[0] ??
                      moment().format("YYYY-MM-DD"),
                    start_time: {
                      hours:
                        workplan.start_time?.split("T")[1]?.split(":")[0] ?? "12",
                      minutes:
                        workplan.start_time?.split("T")[1]?.split(":")[1] ?? "00",
                      type: workplan.start_time_type ?? "am",
                    },
                    repeat: workplan?.repeat ?? "daily",
                    period: workplan?.period ?? 3,
                    day_week_month: workplan?.day_week_month &&
                      !!workplan?.day_week_month.length
                      ? workplan?.day_week_month.map((el) => {
                        // "'Sunday'" => 'Sunday'
                        return el;
                      })
                      : [] ?? ["Sunday"],
                    containers_quote:
                      (workplan?.containers_quote
                        ? Number(workplan?.containers_quote)
                        : 0) ?? 0,
                    name: workplan?.name,
                    type: workplan?.type ?? "container",
                    lifts_quote:
                      (workplan?.lifts_quote
                        ? Number(workplan?.lifts_quote)
                        : 0) ?? 0,
                    bins_quote:
                      (workplan?.bins_quote
                        ? Number(workplan?.bins_quote)
                        : 0) ?? 0,
                    disposal_city:
                      (workplan?.disposal_city
                        ? workplan?.disposal_city.split(",")
                        : []) ?? [],
                    disposal_vehicle:
                      (workplan?.disposal_vehicle
                        ? workplan?.disposal_vehicle.split(",")
                        : []) ?? [],
                    disposal_zone:
                      (workplan?.disposal_zone
                        ? workplan?.disposal_zone.split(",")
                        : []) ?? [],
                    driver: workplan?.driver_id ?? null,
                    activeDriver: workplan?.driver ?? null,
                    drivers: workplan?.drivers ?? null,
                    vehicles:
                      (workplan?.vehicles &&
                        workplan?.vehicles.map((el) => el?.licence_plate)) ??
                      null,
                    assignedVechile: workplan?.vehicles ?? null,
                    driversData: workplan?.drivers,
                    custom_full_alarm:
                      workplan?.custom_full_alarm &&
                        workplan?.custom_full_alarm
                        ? Number(workplan?.custom_full_alarm)
                        : null,
                    container_alarm:
                      (workplan?.container_alarm
                        ? workplan?.container_alarm.split(",").map((el) => {
                          //" 'test' " ==> 'test'
                          return el.replace(/^'|'$/g, "");
                        })
                        : ["FULL_ALARM"]) ?? "Offline",
                  })
                );
              }}

              display="flex" width={'100%'} gap={'5px'} cursor='pointer' alignItems={'center'}>
              <img style={{ width: '18px', height: '12px' }} src={view} alt="view" />
              <Typography style={{ color: '#707070' }} fontSize="12px">View</Typography>
            </Box>
            <Box
              onClick={() => {
                dispatch(
                  executeWorkplanSave(workplan?.id)
                )
              }}
              display="flex" width={'100%'} gap={'5px'} cursor='pointer' alignItems={'center'}>
              <img style={{ width: '18px', height: '12px' }} src={exec} alt="view" />
              <Typography style={{ color: '#707070' }} fontSize="12px">Execute</Typography>
            </Box>
            <Box
              onClick={() => {
                dispatch(
                  workplanDashboardDelete(workplan?.id)
                )
              }}
              display="flex" width={'100%'} gap={'5px'} cursor='pointer' alignItems={'center'}>
              <img style={{ width: '18px', height: '12px' }} src={del} alt="view" />
              <Typography style={{ color: '#707070' }} fontSize="12px">Delete</Typography>
            </Box>
          </Box >

        </Box >
      </Popover ></>
  )
}

export default WorkplanList
