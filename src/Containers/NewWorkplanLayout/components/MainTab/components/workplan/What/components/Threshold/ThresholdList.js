import {
  Divider, IconButton, Typography as MuiTypography, styled
} from '@mui/material'
import { Box } from '@mui/system'

import ResetButton from '../../../../ResetButton'
import { Add, Remove } from '@mui/icons-material'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const ThresholdList = ({
  handleReset,
  setMode

}) => {


  return (
    <Box className={'test'}>
      <Box mt={'20px'}>

        <Divider />
        <Box m={'10px 0'} width={'266px'} sx={{ cursor: 'pointer' }} padding={'8px 16px 8px 22px'} bgcolor={'#FBFAFA'} border={'1px solid #DDDDDD'} borderRadius={'40px'} onClick={() => setMode('Add')} >
          <MuiTypography>Create your first Threshold {'>'} </MuiTypography>
        </Box>


        <Divider />

        <Box pt={'10px'} pl={'20px'} >
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
            onClick={() => setMode('view')}
          >
            <Typography3 >
              123
            </Typography3>
            <Box display={'flex'} gap={'4px'}>
              <IconButton
                onClick={() => {
                }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => {
                }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
          {/* <MuiTypography fontSize={'12px'}>Description of what <br /> is the functionality of threshold </MuiTypography> */}
        </Box>

      </Box>


      {/* <ResetButton handleReset={handleReset} /> */}
    </Box>
  )
}

export default ThresholdList
