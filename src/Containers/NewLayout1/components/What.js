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
  Typography as MuiTypography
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
} from '../../../Redux/Action/filterAction'
import charger from '../../../assets/images/charger.svg'
import styles from '../layout.module.css'
import DoneIcon from '@mui/icons-material/Done'
import ResetButton from './ResetButton'
import { StyledTab, StyledTabs } from '../../../Components/CustomTabs'
import { map } from 'lodash'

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
  lineHeight: '18.72px'
}))

function What({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  stateSelectedRange,
  selectedCity,
  selectedZone,
  selectedVechile,
}) {
  const anchorRef = React.useRef(null)
  const dispatch = useDispatch()
  const location = useLocation()
  const { vechiles } = useSelector(state => state.filterReducer)

  const [value, setValue] = useState(0)


  const handleFilter = () => {
    dispatch(
      setAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedCity: selectedCity,
        selectedZone: selectedZone
        , selectedVechile: selectedVechile
      })
    )

    if (location.pathname === '/dashboard') {
      if (vechiles.length) {
        dispatch(filterStart())
      }
    } else if (location.pathname === '/reports') {
      if (vechiles.length) {
        dispatch(filterReport())
      }
    }

    toggleExpand()
    setActiveTab(null)
  }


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
        style={{ zIndex: 99999, paddingTop: '17px' }}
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
              width={'585px'}
              boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
            >
              <StyledTabs
                value={value}
                onChange={handleChange}
                whatSection={true}
              >
                <StyledTab whatSection={true} label='Classes' />
                <StyledTab whatSection={true} label='Measures' />
                <StyledTab whatSection={true} label='Power Analytics' />
              </StyledTabs>
              {value === 0 ? (
                <ClassesComponent handleReset={handleReset} />
              ) : value === 1 ? (
                <MeasuresComponent handleReset={handleReset} />
              ) : (
                <PowerComponent handleReset={handleReset} />
              )}
            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  )
}

export const ClassesComponent = ({ handleReset }) => {
  const { vechiles, measureOptions, selectedMeasures } = useSelector(
    state => state.filterReducer
  )
  const dispatch = useDispatch()
  const checkifAlreadyExists = value => selectedMeasures.includes(value)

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
                  dispatch(
                    setFilter({
                      name: 'selectedMeasures',
                      value: [...selectedMeasures, option?.value]
                    })
                  )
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
                  dispatch(
                    setFilter({
                      name: 'selectedMeasures',
                      value: selectedMeasures?.filter(
                        value => value !== option?.value
                      )
                    })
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

export const MeasuresComponent = ({ handleReset, value, handleToggle }) => {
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

  const handleAddFilterType = (value) => {
    dispatch(
      setFilter({
        name: 'group_by',
        value: value
      })
    );
  }

  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box>
        {filterBy?.map(filter => (
          <AltListItem selected={group_by} value={filter} handleAddFilterType={handleAddFilterType} />
        ))}
      </Box>

      <Box display={'flex'} flexDirection={'column'}>

        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
    </Box >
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
