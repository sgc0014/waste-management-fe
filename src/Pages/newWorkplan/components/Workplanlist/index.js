import {
  Box,
  Card,
  FormControlLabel,
  IconButton,
  Pagination,
  PaginationItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  styled
} from '@mui/material'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  onSaveNote,
  onSelectCurrentWorkplan,
  setWorkplanAllFilter
} from '../../../../Redux/Action/workplanAction'


import EditIcon from '@mui/icons-material/Edit'

import CloseIcon from '@mui/icons-material/Close'
import SaveIcon from '@mui/icons-material/Save'

import { getWorkplanType } from '@/Helper'
import { fetchWorkplan } from '@/Redux/Action/newWorkplanAction'
import WorkpanListHeader from './WorkplanListHeader'
import { debounce } from 'lodash'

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
  const { ...other } = props
  return <Typography {...other} />
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: '14px'
}))
const StyledFormControlLabel = styled(props => {
  const { ...other } = props
  return <FormControlLabel {...other} />
})(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between'
}))

function WorkpanReportList({ setWorkplanMode }) {


  const { cityData } = useSelector(state => state.workplanReducer)
  const [showFilterModal, setShowFilterModal] = useState(false)
  const [filterAnchor, setFilterAnchor] = React.useState(null)
  const [search, setSearch] = useState('')

  const [CustomersOptions, setCustomersOptions] = useState([])
  const [selectedCity, setSelectedCity] = useState([])
  const [selectedStatus, setSelectedStatus] = useState([])
  console.log('location', cityData)

  const dispatch = useDispatch()

  const { searchWorkplanList: workplanList, totalPage, page } = useSelector(state => state.workplanReducer)

  useEffect(() => {
    dispatch(fetchWorkplan())
  }, [])


  const handleChange = (event, value) => {

    dispatch(setWorkplanAllFilter({
      page: value
    }))
  
    dispatch(fetchWorkplan())


  }


  const [period, setPeriod] = React.useState('Today')
  const [isOpen, setIsOpen] = useState(false)
  const handleClose = event => {
    setIsOpen(false)
  }

  const anchorRef = React.useRef < HTMLDivElement > null

  const handlePeriod = event => {
    setPeriod(event.target.value)
  }

  const handleSelectWorkplan = workplan => {
    dispatch(onSelectCurrentWorkplan(workplan))
  }

  React.useEffect(() => {
    console.log('dispatch data', search)
  }, [search])


  console.log('location')

  return (
    <Card sx={{ height: '100%' }}>
      <WorkpanListHeader
        selectedCity={selectedCity}
        search={search}
        setSearch={setSearch}
        setSelectedCity={setSelectedCity}
        cityData={cityData}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />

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
                workplanList.map(workplan => (
                  <TableRow
                    hover
                    onClick={() => {
                      handleSelectWorkplan(workplan)
                    }}
                    role='checkbox'
                    tabIndex={-1}
                  >
                    <TableCell>
                      <StyledTypo1> {workplan?.name}</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>Customer A</StyledTypo1>
                    </TableCell>

                    <TableCell>
                      <StyledTypo1> {!!workplan?.city_list}</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>
                        {moment(workplan?.last_schedule_date).format(
                          'D MMM YYYY'
                        )}
                      </StyledTypo1>
                    </TableCell>
                    <TableCell>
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
                      >
                        {workplan?.status
                          ? getWorkplanType[workplan?.status] ?? 'open'
                          : '-'}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              <TableRow hover role='checkbox' tabIndex={-1}>
                <TableCell>
                  <StyledTypo1> {'Workplan 1'}</StyledTypo1>
                  <Typography
                    sx={{ fontSize: '11px', color: "rgba('#7E8299',0.6)" }}
                  >
                    Created by{' '}
                    <span style={{ color: '#7E8299' }}>Jonathan</span>
                  </Typography>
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
                      border: theme =>
                        `1px solid ${theme.palette.success.main}`,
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
                      border: theme =>
                        `1px solid ${theme.palette.violet1.main}`,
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
                    Active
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
      </Box>
    </Card>
  )
}

const AddNote = ({ data }) => {
  const dispatch = useDispatch()
  const [note, setNote] = useState('')

  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = event => {
    setAnchorEl(anchorEl ? null : event.currentTarget)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popper' : undefined

  useEffect(() => {
    if (data?.NOTES && !!data?.NOTES.length) {
      setNote(data?.NOTES)
    } else {
      setNote('')
    }
  }, [data])

  const handleAway = e => {
    setAnchorEl(null)
  }

  const handleSave = () => {
    dispatch(onSaveNote({ executedData: data, note }))
  }
  return (
    <Box
      sx={{ color: theme => theme.palette.success.main }}
      key={data?.WORK_PLAN_SCHEDULE_ID}
    >
      <button
        type='button'
        id='note'
        onClick={handleClick}
        style={{
          padding: '.7rem 1rem',
          outline: 'none',
          border: 'none',
          backgroundColor: '#BFC0CC',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          borderRadius: '10px'
        }}
      >
        <>
          {console.log(
            'executedData',
            data,
            data?.NOTES && !!data?.NOTES.length
          )}
          <span>
            {data?.NOTES && !!data?.NOTES.length ? 'See Note' : 'Add Note'}
          </span>{' '}
          <EditIcon sx={{ fontSize: '18px' }} />
        </>

        {/* MAKE IT FUNCTIONAL WHEN BE READ */}
        {/* <>
      <span>See Note</span>{" "}
      <NoteAddIcon sx={{ fontSize: "18px" }} />
      </> */}
      </button>
      <Popover
        onClose={handleAway}
        id={data?.WORK_PLAN_SCHEDULE_ID}
        open={open}
        anchorEl={anchorEl}
        transition
      >
        <Box>
          <Card style={{ boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)' }}>
            <Box p={'10px 15px'}>
              <TextField
                value={note}
                onChange={e => setNote(e.target.value)}
                autoFocus
                multiline
                placeholder={'Write your note here and then press save.'}
                sx={{
                  border: 'none',
                  '& fieldset': { border: 'none' },
                  fontSize: '12px'
                }}
                minRows={5}
                InputProps={{
                  disableUnderline: true // <== added this
                }}
              />

              <Box
                sx={{
                  textAlign: 'end',
                  margin: '5px'
                }}
              >
                <IconButton onClick={handleSave}>
                  <SaveIcon sx={{ marginRight: '5px', cursor: 'pointer' }} />
                </IconButton>
                <IconButton>
                  <CloseIcon onClick={() => setAnchorEl(false)} />
                </IconButton>
              </Box>
            </Box>
          </Card>
        </Box>
      </Popover>
    </Box>
  )
}

export default WorkpanReportList
