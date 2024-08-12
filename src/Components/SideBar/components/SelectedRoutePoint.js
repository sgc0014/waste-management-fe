import { Box, Button, Card, CardContent, ClickAwayListener, Divider, Fade, Popper, Typography } from '@mui/material'
import { styled } from '@mui/system';
import React from 'react'
import alarm from "../../../../src/assets/images/alarm.svg";
import { useDispatch } from 'react-redux';
import { updateDriverContainerStart } from '../../../Redux/Action/workplanDriverAction';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { useTranslation } from 'react-i18next';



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
function SelectedRoutePoint({ selectedContainer }) {
  const dispatch = useDispatch()
  const handleSelectContainer = () => {

    dispatch(updateDriverContainerStart({ selectedContainer: null }))
  }

  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);


  const handleClickAssign = (event) => {

    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'transition-popper' : undefined;

  const clickAwayHandler = (e) => {
    if (e && ((e?.target && e?.target?.parentElement && e?.target?.parentElement?.id && e?.target?.parentElement?.id === 'assign') || (e && e?.target && e?.target?.id && e.target.id === 'assign'))) {
      return
    }
    setOpen(false)
  };
  const {t:translate} = useTranslation()

  return (
    <div >
      <Button
        color={'primary'}
        variant={'contained'}
        sx={{ borderRadius: '40px' }}
        onClick={() => {
          handleSelectContainer()
        }}
        endIcon={<KeyboardArrowLeftIcon />}>
     {translate("Back to list")}       </Button>
      <Box mt={'20px'} display={'flex'} gap={'16px'} alignItems={'center'} >
        <Box width={'44px'} background={'44px'} sx={{ background: theme => theme.palette.grey7.main }} borderRadius={'4px'}>

          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="17" y="32" fill="#EEEEEE" font-size="19" font-weight="600" alignment-baseline="middle">{selectedContainer?.num}</text>
            <path d="M21.7925 7C14.7736 7 9 12.7736 9 19.7925C9 25.6792 12.9623 30.6604 18.3962 32.1321L21.7925 37L25.1887 32.1321C30.6226 30.6604 34.5849 25.6792 34.5849 19.7925C34.5849 12.6604 28.8113 7 21.7925 7Z" fill="#EFA93F" />
            <path d="M20.494 16.68V15.601H22.938V25H21.742V16.68H20.494Z" fill="white" />
          </svg>
        </Box>
        <Box width={'100%'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

          <Box display={'flex'} flexDirection={'column'} justifyContent={'center'}>
            <StyledTypo>{selectedContainer?.container_id}</StyledTypo>
            <StyledTypo1>{selectedContainer?.address}</StyledTypo1>

          </Box>
        </Box>
      </Box>
      <Box mt={'19px'} mb={'9px'}>
        <Typography color="grey" fontSize={'small'}>Visit Frequency:<Typography color="black" fontSize={'small'} component={'span'}> Once a week</Typography></Typography>
        <Box mt={'19px'} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography fontSize={'small'}>Service Start:<Typography color="black" fontSize={'small'} fontWeight={'500'} component={'span'}> 10:13pm</Typography></Typography>
          <Typography color="orange" fontSize={'small'}>5m delay</Typography>
        </Box>
        <Box mt={'19px'} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>

          <Typography fontSize={'small'}>Service End:<Typography color="black" fontSize={'small'} fontWeight={'500'} component={'span'}> 10:13pm</Typography></Typography>

          <Typography sx={{ color: theme => theme.palette.success.main }} fontSize={'small'}>5m early</Typography>

        </Box>

        <Box mt={'19px'} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>

          <Typography fontSize={'small'}>Actual duration:<Typography color="black" fontSize={'small'} fontWeight={'500'} component={'span'}> 7 min</Typography></Typography>


        </Box>
        <Box mt={'19px'} display={'flex'} flexDirection={'column'}>

          <Typography fontSize={'small'}>Next Pickup:</Typography>
          <Typography color="black" fontSize={'small'} fontWeight={'500'} component={'span'}> Saturday 29 August 2023, 09:00AM</Typography>


        </Box>
        <Box mt={'19px'}>
          <Button fullWidth color="error" variant={'contained'} startIcon={<img src={alarm} alt={'alm'} />} endIcon={<KeyboardArrowRightIcon />}>Report Issue</Button>
          <ClickAwayListener onClickAway={clickAwayHandler}>
            <Popper

              modifiers={[
                {
                  name: "offset",
                  options: {
                    offset: [0, 27],
                  },
                },
              ]}
              id={id} open={open} anchorEl={anchorEl} transition>
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                  <Card>

                    <CardContent>
                      <Box sx={{ borderBottom: (theme) => `1px solid ${theme.palette.grey6.main}` }}>
                        <Typography fontWeight={500}>
                          Report for Container: {selectedContainer?.container_id}
                        </Typography>
                      </Box>

                    </CardContent>

                  </Card>
                </Fade>
              )}
            </Popper>
          </ClickAwayListener>
        </Box>
      </Box>
    </div>

  )
}

export default SelectedRoutePoint