import { Box, Card, TextField, Typography } from '@mui/material'
import React from 'react'
import calSvg from '../../../../assets/images/cal.svg'
import CustomAccordion from './components/CustomAccordion'
import { useSelector } from 'react-redux'
import { isEmpty } from 'lodash'
import moment from 'moment'

function Preview() {
  const { selectedWorkplan } = useSelector(state => state.workplanReducer)

  return (
    <Box maxWidth={'1140px'} margin={'0 auto'}>
      <Card>
        <Box textAlign={'left'} p={'10px'}>
          <Box>
            <Typography fontSize={'large'}>Preview Workplan</Typography>

            <Typography><span><img src={calSvg} alt={'cal'} /></span>{moment(selectedWorkplan?.start_date).format('DD MMM, YYYY')}  </Typography>
            <Box pt={'20px'}>

              <CustomAccordion title={'Where'} >
                <Where />
              </CustomAccordion>

              <CustomAccordion title={'When'} >
                <When />
              </CustomAccordion>

              <CustomAccordion title={'What'} isLast={true} >
                <What />
              </CustomAccordion>


            </Box>

          </Box>
        </Box>
      </Card>
    </Box>
  )
}

export const Where = () => {
  const { selectedWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <Box p={'20px'}>
      {!isEmpty(selectedWorkplan?.city_list) &&
        <Box mt={'10px'}>
          <Typography variant='subtitle2'>Cities</Typography>
          {selectedWorkplan?.city_list.split(',').map(name => (
            <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
              {name}
            </Box>
          )

          )}
        </Box>
      }
      {!isEmpty(selectedWorkplan?.zone_list) &&
        <Box mt={'10px'}>
          <Typography variant='subtitle2'>Zones</Typography>
          {selectedWorkplan?.zone_list.split(',').map(name => (
            <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
              {name}
            </Box>
          )

          )}
        </Box>
      }
      {!isEmpty(selectedWorkplan?.location_list) &&
        <Box mt={'10px'}>
          <Typography variant='subtitle2'>Location</Typography>
          {selectedWorkplan?.location_list.split(',').map(name => (
            <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
              {name}
            </Box>
          )

          )}
        </Box>
      }

    </Box>
  )
}

export const When = () => {
  const { selectedWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <Box p={'20px'}>
      <Box mt={'10px'}>
        <Typography variant='subtitle2'>Working Period</Typography>
        <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
          Every {selectedWorkplan?.period} {selectedWorkplan?.repeat === 'daily' ? 'Days' :
            selectedWorkplan?.repeat === 'weekly' ?
              'Weeks' : 'Months'
          }
        </Box>
      </Box>
    </Box>
  )
}


export const What = () => {
  const { selectedWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <Box p={'20px'}>
      <Box>
        <Typography variant='subtitle2'>Source</Typography>
        {!isEmpty(selectedWorkplan?.vehicle_list) && <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Trucks:</span><Typography component={'span'} fontWeight={'300'}>{' '}{selectedWorkplan?.vehicle_list}</Typography>
            </Typography>
          </Box>
        </Box>}
        {!isEmpty(selectedWorkplan?.container_id) && <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Containers({selectedWorkplan?.container_id.split(',').length}):</span><Typography component={'span'} fontWeight={'300'}>{' '}{selectedWorkplan?.container_id}</Typography>
            </Typography>
          </Box>
        </Box>}
      </Box>
      <Box>
        <Typography variant='subtitle2'>Quantity</Typography>
        {!isEmpty(selectedWorkplan?.vehicle_list) && <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Lifts:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.lifts_quote}</Typography>
            </Typography>
          </Box>
        </Box>}
        {!isEmpty(selectedWorkplan?.vehicle_list) && <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Lifts:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.bins_quote}</Typography>
            </Typography>
          </Box>
        </Box>}
        {!isEmpty(selectedWorkplan?.container_id) && <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Container:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.containers_quote}</Typography>
            </Typography>
          </Box>
        </Box>}

      </Box>
      <Box>
        <Typography variant='subtitle2'>Logic</Typography>
        <Box mt={'10px'}>
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Best Route:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.best_route ? 'Enable' : 'Disable'}</Typography>
            </Typography>
          </Box>
        </Box>

      </Box>
    </Box>
  )
}

export default Preview