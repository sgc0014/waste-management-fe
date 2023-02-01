import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'
import {
  Button,
  Grow,
  IconButton,
  Paper,
  Popper,
  styled,
  Typography as MuiTypography,
  TextField,
  InputAdornment
} from '@mui/material'
import { Box } from '@mui/system'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'

import {
  filterStart,
  filterReport,
  setFilter,
  setFilterControl,
  setAllFilter
} from '../../../../../Redux/Action/filterAction'
import charger from '../../../../../assets/images/charger.svg'
import styles from '../../../layout.module.css'
import DoneIcon from '@mui/icons-material/Done'
import ResetButton from './ResetButton'
import { StyledTab, StyledTabs } from '../../../../../Components/CustomTabs'
import { map } from 'lodash'
import SearchIcon from '@mui/icons-material/Search'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos'

const Typography = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}))
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '18px'
}))
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'
}))
const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))

function What({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateGroupBy,
  setStateGroupBy,
  handleFilter,
  selectedVechile,
  setSelectedVechile
}) {
  const anchorRef = React.useRef(null)

  const [value, setValue] = useState(0)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand()
              setTimeout(() => {
                setActiveTab('what')
              }, 200)
            }}
            position={'relative'}
            sx={{}}
            className={styles.whatBox}
          >
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
              flexDirection={'row'}
              gap={'5px'}
            >
              <Typography color='black'>What</Typography>
              <IconButton
                onClick={handleReset}
                sx={{
                  background:
                    'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
                }}
              >
                <img src={charger} alt={'charger'} />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('what')
            }}
            position={'relative'}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === 'what'
            })}
          >
            <Box
              display={'flex'}
              gap={'32px'}
              justifyContent='space-between'
              alignItems={'center'}
            >
              <Box>
                <Typography1 color='black'>Select</Typography1>
                {activeTab !== 'what' ? (
                  <Typography1 color='black'>Measure</Typography1>
                ) : (
                  <Typography2 color='black'>Bins</Typography2>
                )}
              </Box>
              <Box>
                <Button
                  sx={{
                    borderRadius: '40px',
                    background:
                      'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
                  }}
                  variant='contained'
                  onClick={handleFilter}
                >
                  <img src={charger} alt='charger' />
                  <Typography variant={'subtitle1'} sx={{ marginLeft: '6px' }}>
                    Show
                  </Typography>
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      <Popper
        open={expand && activeTab === 'what' && anchorRef}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement='bottom-end'
        disablePortal={false}
        style={{ zIndex: 1200, paddingTop: '17px' }}
        modifiers={{
          flip: {
            enabled: true
          },
          preventOverflow: {
            enabled: true,
            boundariesElement: 'scrollParent'
          }
        }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom'
            }}
          >
            <Box
              component={Paper}
              p={'20px'}
              style={{ borderRadius: '30px' }}
              width={'775px'}
              boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
            >
              <StyledTabs
                value={value}
                onChange={handleChange}
                whatSection={true}
              >
                <StyledTab whatSection={true} label='Source' />

                <StyledTab whatSection={true} label='Classes' />
                <StyledTab whatSection={true} label='Measures' />
                <StyledTab whatSection={true} label='Power Analytics' />
              </StyledTabs>
              <Box pt={'30px'}>
                {value === 0 ? (
                  <SourceComponent
                    handleReset={handleReset}
                    stateSelectedMeasure={stateSelectedMeasure}
                    setSelectedMeasure={setSelectedMeasure}
                    selectedVechile={selectedVechile}
                    setSelectedVechile={setSelectedVechile}
                  />
                ) : value === 1 ? (
                  <ClassesComponent
                    handleReset={handleReset}
                    stateSelectedMeasure={stateSelectedMeasure}
                    setSelectedMeasure={setSelectedMeasure}
                  />
                ) : value === 1 ? (
                  <MeasuresComponent
                    handleReset={handleReset}
                    stateGroupBy={stateGroupBy}
                    setStateGroupBy={setStateGroupBy}
                  />
                ) : value === 2 ? (
                  <MeasuresComponent
                    handleReset={handleReset}
                    stateGroupBy={stateGroupBy}
                    setStateGroupBy={setStateGroupBy}
                  />
                ) : (
                  <PowerComponent handleReset={handleReset} />
                )}
              </Box>
            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  )
}
export const SourceComponent = ({
  handleReset,
  selectedVechile,
  setSelectedVechile
}) => {
  const { vechiles } = useSelector(state => state.filterReducer)
  const [search, setSearch] = useState('')

  const [enable, setEnable] = useState(false)
  const handleAddVechile = vechile => {
    setSelectedVechile([...selectedVechile, vechile])
  }
  const handleRemoveVechile = vechile => {
    setSelectedVechile(selectedVechile.filter(el => el !== vechile))
  }
  return (
    <Box>
      {enable ? (
        <Box display={'flex'} flexDirection={'column'}>
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            p={'16px 0'}
            gap={'10px'}
          >
            <Button
              color='inherit'
              onClick={() => {
                setEnable(false)
              }}
            >
              <ArrowBackIosNewIcon sx={{ width: '10px', height: '10px' }} />
              <Typography3
                sx={{ fontWeight: 400, textTransform: 'capitalize' }}
              >
                Truck Disposals
              </Typography3>
            </Button>
            <Typography1 sx={{ fontWeight: 400 }} color={'grey1.main'}>
              ({selectedVechile.length} Selected)
            </Typography1>
            <Button variant={'outlined'} sx={{ borderRadius: '40px' }}>
              Apply
            </Button>
          </Box>
          <Box width={'100%'} pb={'10px'}>
            <TextField
              sx={{ maxWidth: '160px' }}
              value={search}
              onChange={e => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <SearchIcon />
                  </InputAdornment>
                ),
                style: {
                  height: '33px',
                  borderRadius: '40px'
                }
              }}
              placeholder={'Search'}
            />
          </Box>
          <Box
            display={'flex'}
            flexDirection={'column'}
            maxHeight={'250px'}
            overflow={'auto'}
          >
            {vechiles &&
              vechiles
                .filter(el => el?.toLowerCase().includes(search.toLowerCase()))
                .map(vechile => {
                  const selected = selectedVechile.includes(vechile)
                  return (
                    <Box
                      key={vechile}
                      width={'100%'}
                      display={'flex'}
                      alignItems={'center'}
                      justifyContent={'space-between'}
                      p={'16px 0'}
                      borderBottom={'1px solid #E2E2E2'}
                    >
                      <Typography3 active={selected}>
                        {vechile}
                        {selected && (
                          <DoneIcon
                            fontSize='small'
                            style={{ color: '#41C76D', marginLeft: '9px' }}
                          />
                        )}
                      </Typography3>
                      <Box display={'flex'} gap={'4px'}>
                        <IconButton
                          disabled={selected}
                          onClick={() => {
                            handleAddVechile(vechile)
                          }}
                          sx={{
                            border: '1px solid #5E5E5E',
                            width: '32px',
                            height: '32px'
                          }}
                        >
                          <AddIcon />
                        </IconButton>
                        <IconButton
                          disabled={!selected}
                          onClick={() => {
                            handleRemoveVechile(vechile)
                          }}
                          sx={{
                            border: '1px solid #5E5E5E',
                            width: '32px',
                            height: '32px'
                          }}
                        >
                          <RemoveIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  )
                })}
          </Box>
        </Box>
      ) : (
        <Box display={'flex'} flexDirection={'column'}>
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Button>
              <Typography3
                active={!!selectedVechile.length}
                onClick={() => {
                  setEnable(true)
                }}
                sx={{ textTransform: 'capitalize' }}
              >
                Truck Disposal{' '}
                <Typography1
                  component={'span'}
                  sx={{ fontWeight: 400 }}
                  color={selectedVechile.length > 0 ? 'success.main' : 'grey1.main'}
                >
                  {selectedVechile.length > 0
                    ? `(${selectedVechile.length})`
                    : ''}
                </Typography1>
              </Typography3>
              {selectedVechile.length === 0 && <ArrowForwardIos
                sx={{
                  width: '12px',
                  height: '12px',
                  marginLeft: '5px',
                  color: 'black'
                }}
              />}

              {selectedVechile.length > 0 && <DoneIcon
                fontSize='small'
                style={{ color: '#41C76D', marginLeft: '9px' }}
              />}
            </Button>

            <Box display={'flex'} gap={'4px'}>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <AddIcon />
              </IconButton>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <RemoveIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      )}
      <ResetButton handleReset={handleReset} />
    </Box>
  )
}
export const ClassesComponent = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure
}) => {
  const { vechiles, measureOptions } = useSelector(state => state.filterReducer)
  const dispatch = useDispatch()
  const checkifAlreadyExists = value => stateSelectedMeasure.includes(value)

  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Typography3>
              {option?.name}
              {checkifAlreadyExists(option?.value) && (
                <DoneIcon
                  fontSize='small'
                  style={{ color: '#41C76D', marginLeft: '9px' }}
                />
              )}
            </Typography3>
            <Box display={'flex'} gap={'4px'}>
              <IconButton
                disabled={checkifAlreadyExists(option?.value)}
                onClick={() => {
                  setSelectedMeasure([...stateSelectedMeasure, option?.value])
                }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <AddIcon />
              </IconButton>
              <IconButton
                disabled={!checkifAlreadyExists(option?.value)}
                onClick={() => {
                  setSelectedMeasure(
                    stateSelectedMeasure?.filter(
                      value => value !== option?.value
                    )
                  )
                }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <RemoveIcon />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export const MeasuresComponent = ({
  handleReset,
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy
}) => {
  const {
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity
    },
    filterBy,
    group_by
  } = useSelector(state => state.filterReducer)

  const dispatch = useDispatch()
  // setFilterControl
  const measureOptions = [
    {
      name: 'totalLifts',
      value: totalLifts,
      label: 'Total Lifts'
    },
    {
      name: 'totalBins',
      value: totalBins,
      label: 'Total Bins'
    },
    {
      name: 'binPosition',
      value: binPosition,
      label: 'Bin Position'
    },
    {
      name: 'binSize',
      value: binSize,
      label: 'Bin Size'
    },
    {
      name: 'binColor',
      value: binColor,
      label: 'Bin Color'
    },
    {
      name: 'binCapacity',
      value: binCapacity,
      label: 'Bin Capacity'
    }
  ]

  const handleAddFilterType = value => {
    setStateGroupBy(value)
  }

  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box>
        {filterBy?.map(filter => (
          <AltListItem
            selected={stateGroupBy}
            value={filter}
            handleAddFilterType={handleAddFilterType}
          />
        ))}
      </Box>

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
    </Box>
  )
}
export const PowerComponent = ({ handleReset }) => {
  const {
    filterControl: { average, totalVechile, vechilePerformance }
  } = useSelector(state => state.filterReducer)
  const measureOptions = [
    {
      name: 'average',
      value: average,
      label: 'Average'
    },
    {
      name: 'totalVechile',
      value: totalVechile,
      label: 'Total Vechile'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vechile Performance'
    }
  ]

  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
    </Box>
  )
}
export const AltListItem = ({ value, handleAddFilterType, selected }) => {
  return (
    <Box
      width={'100%'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'space-between'}
      p={'16px 0'}
      borderBottom={'1px solid #E2E2E2'}
    >
      <Typography3>
        {value?.name}
        {selected?.name === value?.name && (
          <DoneIcon
            fontSize='small'
            style={{ color: '#41C76D', marginLeft: '9px' }}
          />
        )}
      </Typography3>
      <Box display={'flex'} gap={'4px'}>
        <IconButton
          onClick={() => handleAddFilterType(value)}
          sx={{
            border: '1px solid #5E5E5E',
            width: '32px',
            height: '32px'
          }}
        >
          <AddIcon />
        </IconButton>
      </Box>
    </Box>
  )
}
export const ListItem = ({ name, value, handleToggle, label }) => {
  const dispatch = useDispatch()
  return (
    <Box
      width={'100%'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'space-between'}
      p={'16px 0'}
      borderBottom={'1px solid #E2E2E2'}
    >
      <Typography3>
        {label}
        {value && (
          <DoneIcon
            fontSize='small'
            style={{ color: '#41C76D', marginLeft: '9px' }}
          />
        )}
      </Typography3>
      <Box display={'flex'} gap={'4px'}>
        <IconButton
          disabled={value}
          onClick={() =>
            dispatch(
              setFilterControl({
                [name]: !value
              })
            )
          }
          sx={{
            border: '1px solid #5E5E5E',
            width: '32px',
            height: '32px'
          }}
        >
          <AddIcon />
        </IconButton>
        <IconButton
          disabled={!value}
          onClick={() =>
            dispatch(
              setFilterControl({
                [name]: !value
              })
            )
          }
          sx={{
            border: '1px solid #5E5E5E',
            width: '32px',
            height: '32px'
          }}
        >
          <RemoveIcon />
        </IconButton>
      </Box>
    </Box>
  )
}

export default What
