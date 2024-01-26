import CustomCheckbox from '@/Components/CustomCheckbox'
import { Close, FilterAlt, Search } from '@mui/icons-material'
import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  FormGroup,
  IconButton,
  InputAdornment,
  Pagination,
  Popover,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  styled
} from '@mui/material'
import Typography from '@mui/material/Typography'
import moment from 'moment'
import * as React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Detail from '../../../../Components/ContainerDetail'
import {
  onFetchContainerStart,
  setAllFilter
} from '../../../../Redux/Action/mapAction'
import offlineContainer from '../../../../assets/images/offlineContainer.svg'
import onlineContainer from '../../../../assets/images/onlineContainer.svg'
import FilterHeader from './FilterHeader'
import FilterCalendar from './FilterCalendar'
import CustomSwitch from '@/Pages/Reports/components/CustomSwitch'
import { translate } from '@/helpers/common'
import { StyledCheckbox } from '@/Components/StyledCheckbox'
import { IOSSwitch } from '@/Components/StyledSwitch'
import FilterDestinations from './FilterDestination'

export default function VehicleList ({ setZoom }) {
  const {
    container: { total, containerlist: containersList },
    searchContainer: search,
    searchType,
    containerPageData,
    containerHeadCells: headCells
  } = useSelector(state => state.mapReducer)
  console.log('search', search)
  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState(null)
  const [city, setCity] = React.useState(null)
  const [page, setPage] = React.useState(1)
  const setHeadCells = newheadCells => {
    dispatch(
      setAllFilter({
        containerHeadCells: newheadCells
      })
    )
  }

  const handleFilter = searchValue => {
    dispatch(
      onFetchContainerStart(searchValue, page, (page - 1) * 10, searchType)
    )
  }

  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(
        onFetchContainerStart(undefined, page, (page - 1) * 10, searchType)
      )
      // Send Axios request here
    }, 1000)

    return () => clearTimeout(delayDebounceFn)
  }, [search])

  const setSearch = word => {
    dispatch(setAllFilter({ searchContainer: word }))
  }

  const handleChangeType = newType => {
    console.log('newType', newType)
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: true
      })
    )

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType))
  }
  return (
    <div>
      <FilterDestinations setZoom={setZoom} handleFilter={handleFilter} />
      <Divider />

      <Box
        p={'18px 0'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-around'}
      >
        <FilterCalendar setZoom={setZoom} />
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'center'}
          width={'100%'}
          gap={'26px'}
        >
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: '7px',
                flexDirection: 'column',
                gap: '3px'
              }}
              control={
                <IOSSwitch
                  checked={searchType === 'Online'}
                  onChange={e => {
                    if (searchType === 'Online') {
                      handleChangeType('Offline')
                    } else {
                      handleChangeType('Online')
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: '0.4', fontSize: '12px' }}>
                  {searchType === 'Online'
                    ? translate('Online')
                    : translate('Offline')}
                </Typography>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: '7px',
                flexDirection: 'column',
                gap: '3px'
              }}
              control={
                <IOSSwitch
                  checked={searchType === 'collected'}
                  onChange={e => {
                    if (searchType === 'collected') {
                      handleChangeType('notCollected')
                    } else {
                      handleChangeType('collected')
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: '0.4', fontSize: '12px' }}>
                  {searchType === 'collected'
                    ? translate('Collected')
                    : translate('Uncollected')}
                </Typography>
              }
            />
          </FormGroup>
        </Box>
      </Box>
      <Divider />

      <VehicleCollapse
        pageData={containerPageData}
        page={page}
        setPage={setPage}
        city={city}
        data={containersList}
        total={total}
        type={searchType}
        search={search}
        setSearch={setSearch}
        headCells={headCells}
        setHeadCells={setHeadCells}
      />
    </div>
  )
}

const Typography5 = styled(Typography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: '#B5B5C3'
}))
const CheckboxLabel = styled(props => {
  const { ...other } = props
  return <Typography {...other} />
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: '14px',
  lineHeight: '19px',
  color: '#7E8299',
  textTransform: 'uppercase'
}))

export const VehicleCollapse = ({
  data,
  city,
  page,
  total,
  type,
  setType,
  search,
  setSearch,
  pageData,
  headCells,
  setHeadCells
}) => {
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = React.useState(false)
  const [pageEvents, setPageEvents] = React.useState(false)

  const handlePagination = (e, value) => {
    console.log('value', value)
    dispatch(onFetchContainerStart(city, value, 10, type))
  }

  const filteredData = data
  const handleClickContainer = data => {
    dispatch(
      setAllFilter({
        graphData: []
      })
    )
    setOpenDialog(data)
  }

  const handleChangeType = newType => {
    console.log('newType', newType)
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: true
      })
    )

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType))
  }

  const handleSelect = () => {
    setHeadCells(
      headCells.map(head => {
        return {
          ...head,
          visible: !isAllSelected ? false : true
        }
      })
    )
  }
  const isAllSelected = headCells?.find(el => !el?.visible)

  const hideHeader = selected => {
    setHeadCells(
      headCells.map(head => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible
        }
      })
    )
  }

  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  return (
    <Box>
      <Detail
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        noBtn={true}
      />
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-around'}
        pt={'30px'}
      >
        <div className='filter-box'>
          <Button
            type='button'
            className='btn btn-filter btn'
            onClick={handleClick}
            style={{ width: '100px' }}
            startIcon={<FilterAlt />}
          >
            <Typography fontSize={'14px'} textTransform={'none'}>
              Filter
            </Typography>
          </Button>
        </div>
        <TextField
          sx={{
            width: '534px',
            mr: '10px',
            ml: '10px'
          }}
          value={search}
          onChange={e => setSearch(e.target.value)}
          variant='outlined'
          placeholder={translate('Search')}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Search />
              </InputAdornment>
            ),
            style: {
              height: '44px',
              borderRadius: '7px'
            }
          }}
        />
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-around'}
          width={'100%'}
        >
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: '7px',
                flexDirection: 'column',
                gap: '3px'
              }}
              control={
                <IOSSwitch
                  checked={type === 'All'}
                  onChange={() => {
                    handleChangeType('All')
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: '0.4', fontSize: '12px' }}>
                  {translate('All')}
                </Typography>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: '7px',
                flexDirection: 'column',
                gap: '3px'
              }}
              control={
                <IOSSwitch
                  checked={type === 'Online'}
                  onChange={e => {
                    if (type === 'Online') {
                      handleChangeType('Offline')
                    } else {
                      handleChangeType('Online')
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: '0.4', fontSize: '12px' }}>
                  {type === 'Online'
                    ? translate('Online')
                    : translate('Offline')}
                </Typography>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: '7px',
                flexDirection: 'column',
                gap: '3px'
              }}
              control={
                <IOSSwitch
                  checked={type === 'collected'}
                  onChange={e => {
                    if (type === 'collected') {
                      handleChangeType('notCollected')
                    } else {
                      handleChangeType('collected')
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: '0.4', fontSize: '12px' }}>
                  {type === 'collected'
                    ? translate('Collected')
                    : translate('Uncollected')}
                </Typography>
              }
            />
          </FormGroup>
        </Box>
      </Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        pt={'10px'}
      >
        <div />
      </Box>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)',
            borderRadius: '6px',
            marginTop: '6px',
            padding: '24px 2px 2px 19px',
            width: '209px'
          }
        }}
      >
        <Box display={'flex'} flexDirection={'column'}>
          <Box
            display={'flex'}
            gap={'10px'}
            alignItems={'center'}
            p={'5px 19px 10px 0'}
          >
            <Button onClick={handleSelect} fullWidth>
              <Typography5>
                {isAllSelected ? translate('Select') : translate('Deselect')}{' '}
                {translate('all')}
              </Typography5>
            </Button>
          </Box>
          {headCells?.map(head => (
            <FormControlLabel
              sx={{
                flexDirection: 'row-reverse',
                marginRight: 0,
                marginLeft: '0',
                justifyContent: 'space-between'
              }}
              control={
                <StyledCheckbox
                  isActive={head?.visible}
                  checked={head?.visible}
                  onClick={() => hideHeader(head)}
                />
              }
              label={<CheckboxLabel>{head?.label}</CheckboxLabel>}
            />
          ))}
        </Box>
      </Popover>
      <Box maxHeight={'calc(100vh - 520px)'} sx={{ overflowX: 'auto' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {headCells
                ?.filter(el => el?.visible)
                .map(head =>
                  head?.id === 'ACTUAL_VOLUME' ? (
                    <TableCell sortDirection={'asc'}>
                      <Typography fontSize={'12px'} sx={{ color: '#707070' }}>
                        {head?.label}
                      </Typography>
                    </TableCell>
                  ) : (
                    <TableCell sortDirection={'asc'}>
                      <Typography fontSize={'12px'} sx={{ color: '#707070' }}>
                        {head?.label}
                      </Typography>
                    </TableCell>
                  )
                )}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData?.map(data => (
                <TableRow hover onClick={() => handleClickContainer(data)}>
                  {headCells
                    .filter(el => el?.visible)
                    .map(head =>
                      head?.id === 'UPDATED_AT' ? (
                        <TableCell>
                          {moment(data?.UPDATED_AT).format('LT ddd, MMM DD') ??
                            '-'}
                        </TableCell>
                      ) : head?.id === 'LAST_PICKUP_DATE' ? (
                        <TableCell>
                          {moment(data?.LAST_PICKUP_DATE).format(
                            'LT ddd, MMM DD'
                          ) ?? '-'}
                        </TableCell>
                      ) : head?.id === 'CUSTOMER_NAME' ? (
                        <TableCell>{data?.CUSTOMER_NAME ?? '-'}</TableCell>
                      ) : head?.id === 'ACTUAL_VOLUME' ? (
                        <TableCell>
                          {Math.round(data?.ACTUAL_VOLUME) ?? '-'}%
                        </TableCell>
                      ) : head?.id === 'address' ? (
                        <TableCell>{data?.CONTAINER_ADDRESS ?? '-'}</TableCell>
                      ) : head?.id === 'CONTAINER_TYPE' ? (
                        <TableCell>{data?.CONTAINER_TYPE ?? '-'}</TableCell>
                      ) : head?.id === 'container_id' ? (
                        <TableCell key={data?.container_id}>
                          <Box
                            display={'flex'}
                            alignItems={'center'}
                            gap={'10px'}
                          >
                            <img
                              src={
                                data?.is_online
                                  ? onlineContainer
                                  : offlineContainer
                              }
                              alt='logo-img'
                            />
                            <Typography fontSize={'small'}>
                              {data[head?.id] ?? ''}
                            </Typography>
                          </Box>
                        </TableCell>
                      ) : (
                        <TableCell>
                          <Box
                            display={'flex'}
                            alignItems={'center'}
                            gap={'10px'}
                          >
                            {console.log('data', data, data[head?.id], data)}
                            <Typography fontSize={'small'}>
                              {data[head?.id] ?? '-'}
                            </Typography>
                          </Box>
                        </TableCell>
                      )
                    )}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      {
        <Box
          display={'flex'}
          justifyContent={'center'}
          p={'20px 0'}
          margin={'0 auto'}
        >
          <Pagination
            onChange={handlePagination}
            size={'small'}
            count={Math.ceil(total / 10)}
            variant='outlined'
            color='primary'
          />
        </Box>
      }
    </Box>
  )
}
