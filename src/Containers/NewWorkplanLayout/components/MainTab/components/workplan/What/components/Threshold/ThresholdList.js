import {
  Divider, Typography
} from '@mui/material'
import { Box } from '@mui/system'

import ResetButton from '../../../../ResetButton'

const ThresholdList = ({
  handleReset,
  setMode

}) => {


  return (
    <Box className={'test'}>
      <Box mt={'20px'}>

        <Divider />
        <Box m={'10px 0'} width={'266px'} sx={{ cursor: 'pointer' }} padding={'8px 16px 8px 22px'} bgcolor={'#FBFAFA'} border={'1px solid #DDDDDD'} borderRadius={'40px'} onClick={() => setMode('Add')} >
          <Typography>Create your first Threshold {'>'} </Typography>
        </Box>


        <Divider />
        <Box pt={'10px'} pl={'20px'} >

          <Typography fontSize={'12px'}>Description of what <br /> is the functionality of threshold </Typography>
        </Box>

      </Box>


      {/* <ResetButton handleReset={handleReset} /> */}
    </Box>
  )
}

export default ThresholdList
