import { Box, Button, FormControlLabel, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import driverPng from '../../assets/images/driver.png'
import logoPng from '../../assets/images/logo.png'
import { StyledCheckbox } from '../../Components/StyledCheckbox'
import StyledTextfield from '../../Components/StyledTextfield'

function DriverLogin() {
  const navigate = useNavigate()
  const handleRoute = () => {
    navigate('/driver-dashboard')
  }
  return (
    <Box display={'flex'} position={'relative'} alignItems={'center'} width={'100vw'} height={'100vh'}>
      <Box width={'50%'} gap={'20px'} display={'flex'} flexDirection={'column'} justifyContent={'center'} alignItems={'center'}>
        <img src={logoPng} alt={'driver'} style={{ width: '100%', maxWidth: '215px', height: '89px', objectFit: 'cover' }} />
        <Box width={'100%'} mb={'50px'} mt={'61px'} display={'flex'} flexDirection={'column'} justifyContent={'center'} alignItems={'center'}>

          <Typography fontWeight={500} sx={{ fontSize: '23px' }} >Log in</Typography>
        </Box>

        <Box width={'100%'} maxWidth={'435px'} display={'flex'} flexDirection={'column'} justifyContent={'center'} alignItems={'center'} gap={'20px'} >

          <StyledTextfield variant="outlined" fullWidth placeholder={'Email'} />
          <StyledTextfield variant="outlined" fullWidth placeholder={'Password'} />
          <Box width={'100%'} display={'flex'}>
            <FormControlLabel control={<StyledCheckbox isActive={true} defaultChecked />} label={
              <Typography fontSize={'small'} sx={{ color: theme => theme.palette.grey6.main, }}>Stay Logged in</Typography>
            } />
          </Box>
          <Button onClick={() => {
            handleRoute()
          }} fullWidth variant={'contained'} color={'info'} >Login</Button>
          <Button fullWidth sx={{ color: theme => theme.palette.grey6.main, textTransform: 'none', fontWeight: 400 }}  >I forgot my password</Button>

        </Box>
        <Box position={'absolute'} bottom={'30px'} left={'auto'} right={'auto'}>

          <Typography fontSize={'small'} sx={{ color: theme => theme.palette.grey6.main, }}>Powered by Projaix</Typography>
        </Box>
      </Box>
      <Box width={'50%'}>
        <img src={driverPng} alt={'driver'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Box>


    </Box>
  )
}

export default DriverLogin