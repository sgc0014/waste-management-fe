import { Box, Divider, Typography } from '@mui/material'
import { styled } from '@mui/system';
import React from 'react'
import backArrow from "../../../../src/assets/images/back-arrow.svg";
import { useDispatch } from 'react-redux';
import { updateDriverContainerStart } from '../../../Redux/Action/workplanDriverAction';

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#009EF7',
  fontSize: '14px',
  lineHeight: '20.96px'

}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#3F4254',
  fontSize: '13px',
  lineHeight: '20.96px'

}));
function RoutePoint({ container, num }) {
  const dispatch = useDispatch()
  const handleSelectContainer = () => {

    dispatch(updateDriverContainerStart({ selectedContainer: { ...container, num } }))
  }
  return (
    <div >

      <Box sx={{ cursor: 'pointer' }} onClick={() => handleSelectContainer()} display={'flex'} gap={'16px'} alignItems={'center'} >
        <Box width={'44px'} background={'44px'} sx={{ background: theme => theme.palette.grey7.main }} borderRadius={'4px'}>

          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="17" y="32" fill="#EEEEEE" font-size="19" font-weight="600" alignment-baseline="middle">{num}</text>
            <path d="M21.7925 7C14.7736 7 9 12.7736 9 19.7925C9 25.6792 12.9623 30.6604 18.3962 32.1321L21.7925 37L25.1887 32.1321C30.6226 30.6604 34.5849 25.6792 34.5849 19.7925C34.5849 12.6604 28.8113 7 21.7925 7Z" fill="#EFA93F" />
            <path d="M20.494 16.68V15.601H22.938V25H21.742V16.68H20.494Z" fill="white" />
          </svg>
        </Box>
        <Box width={'100%'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

          <Box display={'flex'} flexDirection={'column'} justifyContent={'center'}>
            <StyledTypo>{container?.container_id}</StyledTypo>
            <StyledTypo1>{container?.address}</StyledTypo1>

          </Box>
          <img src={backArrow} style={{ transform: 'rotate(180deg)' }} alt={'arrow'} />
        </Box>
      </Box>
      <Box mt={'10px'} mb={'9px'}>

        <Divider />
      </Box>
    </div>

  )
}

export default RoutePoint