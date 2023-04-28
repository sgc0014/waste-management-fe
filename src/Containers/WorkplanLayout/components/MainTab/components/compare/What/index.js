import {
  Button,
  Grow,
  IconButton,
  Typography as MuiTypography,
  Paper,
  Popper,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import clsx from 'clsx'
import React, { useState } from 'react'

import { StyledTab, StyledTabs } from '../../../../../../../Components/CustomTabs'
import charger from '../../../../../../../assets/images/charger.svg'
import styles from '../../../../../layout.module.css'
import ClassesComponent from './components/Classes'
import MeasuresComponent from './components/Measures'
import PowerComponent from './components/Power'
import SourceComponent from './components/Source'
import Wrapper from '../Wrapper'
import { useDispatch, useSelector } from 'react-redux'
import { setWorkplanAllFilter } from '../../../../../../../Redux/Action/workplanAction'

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

  selectedVechile,
  setSelectedVechile
}) {
  const dispatch = useDispatch()

  const { type, showWorkplanRoute, selectedWorkplan } = useSelector(state => state.workplanReducer)
  const anchorRef = React.useRef(null)

  const [value, setValue] = useState(0)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const handleShow = () => {
    dispatch(setWorkplanAllFilter({
      isCompareMode: true
    }))
    setActiveTab(null)
  }
  const handleHide = () => {
    dispatch(setWorkplanAllFilter({
      isCompareMode: true
    }))
    setActiveTab(null)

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
                onClick={handleHide}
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
              if (selectedWorkplan) {

                setActiveTab('what')
              }
            }}
            position={'relative'}
            width={'228px'}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === 'what'
            })}
          >
            <Box
              display={'flex'}
              gap={'15px'}
              justifyContent='space-between'
              alignItems={'center'}
            >
              <Box>
                <Typography1 color='black'>Select</Typography1>
                <Typography2 color='black'>Route,Target</Typography2>

              </Box>
              <Box>
                <Button
                  sx={{
                    borderRadius: '40px',
                    background:
                      '#3292EB'
                  }}
                  variant='contained'
                  onClick={handleShow}
                  disabled={!selectedWorkplan}
                >
                  <Typography fontSize={'small'} textTransform={'capitalize'} variant={'subtitle1'} sx={{ marginLeft: '3px' }}>
                    Compare
                  </Typography>
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      <Wrapper
        placement="bottom-end"
        expand={expand} activeTab={activeTab} anchorRef={anchorRef} activeValue={'what'}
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
            <StyledTab whatSection={true} label='Route Plan' />
            <StyledTab whatSection={true} label='Performance' />

            <StyledTab whatSection={true} label='Target2' />


            <StyledTab whatSection={true} label='Target3' />
          </StyledTabs>
          <Box pt={'30px'}>
            {value === 0 ? (
              <PowerComponent handleReset={handleReset} />

            ) : value === 1 ? (
              <ClassesComponent
                handleReset={handleReset}
                stateSelectedMeasure={stateSelectedMeasure}
                setSelectedMeasure={setSelectedMeasure}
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
      </Wrapper>
    </div>
  )
}

export default What
