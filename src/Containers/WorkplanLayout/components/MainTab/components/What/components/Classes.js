import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  IconButton, styled, Typography as MuiTypography
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import DoneIcon from '@mui/icons-material/Done'
import { setWorkplanAllFilter, setWorkplanFilter } from '../../../../../../../Redux/Action/workplanAction'
import ResetButton from '../../ResetButton'
import CollapseList from '../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList'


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
  const { selectedContainers, containers_quote, lifts_quote, bins_quote, type,
    containers, vechiles } = filterState
  const dispatch = useDispatch()


  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>

        {type === 'truck' ?
          <>
            <Box
              width={'100%'}
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
              p={'16px 0'}
              borderBottom={'1px solid #E2E2E2'}
            >
              <Typography3>
                Bins
                <Typography4 variant={'span'}>
                  {` <${bins_quote === 0 ? 'set' : bins_quote}>`}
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
                      bins_quote: bins_quote === vechiles.length ? bins_quote : bins_quote + 1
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
                <Typography3 sx={{ padding: '0 5px' }}>{bins_quote}</Typography3>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      bins_quote: bins_quote === 0 ? 0 : bins_quote - 1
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
                Lifts
                <Typography4 variant={'span'}>
                  {` <${lifts_quote === 0 ? 'set' : lifts_quote}>`}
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
                      lifts_quote: lifts_quote + 1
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
                <Typography3 sx={{ padding: '0 5px' }}>{lifts_quote}</Typography3>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      lifts_quote: lifts_quote === 0 ? 0 : lifts_quote - 1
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
          </>
          :
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Box display={'flex'} alignItems={'center'} gap={'5px'}>

              <Typography3>
                Containers {`(${selectedContainers.length})`}

                {/* <Typography4 variant={'span'}>
                {` <${containers_quote === 0 ? 'set' : containers_quote}>`}
              </Typography4> */}


              </Typography3>
              <Box component={'span'} display='flex' alignItems={'center'}>
                {'<'}
                <input type={'number'} style={{
                  border: 'none',
                  outline: 'none',
                  fontSize: '13px',
                  width: '30px',
                }}
                  id='setInput'
                  value={containers_quote === 0 ? null : containers_quote}
                  onChange={(e) => {
                    console.log('check', e.target.value, Number(e.target.value) <= containers.length && Number(e.target.value) <= selectedContainers.length)
                    if (Number(e.target.value) <= containers.length && Number(e.target.value) <= selectedContainers.length) {
                      dispatch(setWorkplanAllFilter({
                        containers_quote: Number(e.target.value) ? Number(e.target.value) : 0

                      }))
                    } else {
                      dispatch(setWorkplanAllFilter({
                        containers_quote: selectedContainers.length

                      }))
                    }

                  }}
                  placeholder='set'
                />
                {'>'}

              </Box>
            </Box>

            <Box display={'flex'} gap={'4px'} alignItems={'center'}>
              <IconButton
                disabled={containers_quote === containers.length}
                onClick={() => {
                  dispatch(setWorkplanAllFilter({
                    containers_quote: (containers_quote === containers.length || selectedContainers.length === containers_quote) ? containers_quote : containers_quote + 1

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
        }


        {/* <Box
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
        </Box> */}

      </Box>
    </Box>
  )
}
export default ClassesComponent