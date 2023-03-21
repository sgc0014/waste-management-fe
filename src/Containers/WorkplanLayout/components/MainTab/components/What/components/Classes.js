import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import DoneIcon from '@mui/icons-material/Done'
import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'
import { setFilter, setFilterControl } from '../../../../../../../Redux/Action/filterAction'
import { setWorkplanAllFilter } from '../../../../../../../Redux/Action/workplanAction'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '13px',
  fontWeight: 400,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))

const ClassesComponent = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure
}) => {
  const filterState = useSelector(state => state.workplanReducer)
  const { selectedContainers, containers_quote } = filterState
  const dispatch = useDispatch()
  const checkifAlreadyExists = value => stateSelectedMeasure.includes(value)

  const [enableTab, setEnableTab] = useState(null)
  console.log('enableTab', enableTab)
  const handleAddVechile = (option, showOnlyName) => {
    dispatch(setFilter({ name: showOnlyName, value: [...filterState[showOnlyName], option] }));



  }
  const handleRemoveVechile = (option, showOnlyName) => {
    dispatch(setFilter({ name: showOnlyName, value: filterState[showOnlyName].filter(el => el !== option) }));


  }
  const handleSetTab = (value) => {
    console.log('enableTab', value)

    setEnableTab(value)
  }

  const handleAddParentData = (option) => {
    console.log(option)
    dispatch(setFilterControl({
      [option?.filterName]: true
    }))
    setSelectedMeasure([...stateSelectedMeasure, option?.value])
  }

  const handleRemoveParentData = (option) => {
    console.log(['as'])
    dispatch(setFilterControl({
      [option?.filterName]: false
    }))
    setSelectedMeasure(
      stateSelectedMeasure?.filter(
        value => value !== option?.value
      ))
  }



  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Lift(3)
            <Typography4 variant={'span'}>
              {` <${'set'}>`}
            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {

              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <AddIcon />
            </IconButton>
            <Typography3 sx={{ padding: '0 5px' }}>0</Typography3>
            <IconButton
              onClick={() => {

              }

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
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Containers {`(${selectedContainers.length})`}
            <Typography4 variant={'span'}>
              {` <${containers_quote === 0 ? 'set' : containers_quote}>`}
            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {
                dispatch(setWorkplanAllFilter({
                  containers_quote: containers_quote + 1
                }))
              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <AddIcon />
            </IconButton>
            <Typography3 sx={{ padding: '0 5px' }}>{containers_quote}</Typography3>
            <IconButton
              onClick={() => {
                dispatch(setWorkplanAllFilter({
                  containers_quote: containers_quote === 0 ? 0 : containers_quote - 1
                }))
              }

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

        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Pick Up Point(3)
            <Typography4 variant={'span'}>

            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {

              }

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
              onClick={() => {

              }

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
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Location(3)
            <Typography4 variant={'span'}>

            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {

              }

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
              onClick={() => {

              }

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

      </Box>
    </Box>
  )
}
export default ClassesComponent