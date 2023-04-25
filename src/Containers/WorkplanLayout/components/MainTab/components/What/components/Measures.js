import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { AltListItem, ListItem } from './ListItem'
import { IconButton, Typography as MuiTypography, styled } from '@mui/material'
import DoneIcon from '@mui/icons-material/Done'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import CollapseList from '../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList'
import { setWorkplanFilter } from '../../../../../../../Redux/Action/workplanAction'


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
const MeasuresComponent = ({
  handleReset,
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy
}) => {


  const filterState = useSelector(state => state.workplanReducer)
  const { selectedContainers, containers_quote, lifts_quote, bins_quote, containerAlarmsOptions } = filterState

  const dispatch = useDispatch()
  // setFilterControl

  const [enableTab, setEnableTab] = useState(null);

  const handleAddVechile = (option, showOnlyName, single = false) => {
    if (!single) {

      dispatch(
        setWorkplanFilter({
          name: showOnlyName,
          value: [...filterState[showOnlyName], option]
        })
      );
    }
    else {
      dispatch(
        setWorkplanFilter({
          name: showOnlyName,
          value: [option]
        })
      );
    }

  };
  const handleRemoveVechile = (option, showOnlyName) => {
    
    if (filterState[showOnlyName].length !== 1) {
      dispatch(
        setWorkplanFilter({
          name: showOnlyName,
          value: filterState[showOnlyName].filter((el) => el !== option)
        })
      );
    }

  };

  // const handleAddContainerAlarm = (option, showOnlyName, single = false) => {
  //   if (!single) {
  //     if (filterState[showOnlyName].includes('MUST_COLLECTED')) {
  //       if (option.includes('CONTAINER_OFFLINE') || option.includes('FALL_ALARM')) {
  //         dispatch(
  //           setWorkplanFilter({
  //             name: showOnlyName,
  //             value: [...filterState[showOnlyName], option]
  //           })
  //         );
  //       }
  //     } else if (filterState[showOnlyName].includes('FULL_ALARM')) {
  //       if (option.includes('CONTAINER_OFFLINE') || option.includes('FALL_ALARM')) {
  //         dispatch(
  //           setWorkplanFilter({
  //             name: showOnlyName,
  //             value: [...filterState[showOnlyName], option]
  //           })
  //         );
  //       }
  //     } else {
  //       dispatch(
  //         setWorkplanFilter({
  //           name: showOnlyName,
  //           value: [...filterState[showOnlyName], option]
  //         })
  //       );
  //     }

  //   }
  //   else {
  //     dispatch(
  //       setWorkplanFilter({
  //         name: showOnlyName,
  //         value: [option]
  //       })
  //     );
  //   }

  // };
  // const handleRemoveContainerAlarm = (option, showOnlyName) => {
  //   if (filterState[showOnlyName].length !== 1) {
  //     dispatch(
  //       setWorkplanFilter({
  //         name: showOnlyName,
  //         value: filterState[showOnlyName].filter((el) => el !== option)
  //       })
  //     );
  //   }

  // };
  const handleSetTab = (value) => {
    console.log('enableTab', value);

    setEnableTab(value);
  };

  const handleAddParentData = (option) => {
    console.log(option);
    dispatch(
      setWorkplanFilter({
        [option?.filterName]: true
      })
    );
  };

  const handleRemoveParentData = (option) => {
    dispatch(
      setWorkplanFilter({
        [option?.filterName]: false
      })
    );

  };



  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box display={'flex'} flexDirection={'column'}>
        <CollapseList
          displaySelectedValue
          selectedData={filterState['container_alarm']}
          handleAddData={(data) =>
            handleAddVechile(data, 'container_alarm')
          }
          handleRemoveData={(data) =>
            handleRemoveVechile(data, 'container_alarm')
          }
          enableTab={enableTab}
          handleReset={handleReset}
          title={'Collection Cause'}
          handleSetTab={handleSetTab}
          data={containerAlarmsOptions}
          activeTab={'Collection Cause'}
          handleAddParentData={() => { }}
          handleRemoveParentData={() => { }}
          parentSelected={true}
          showSelected={true}
          disableMainTab={true}
          customValue={true}
        />
        {/* <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Container Volume(3)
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
            Container 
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
        </Box> */}
      </Box>
    </Box>
  )
}

export default MeasuresComponent