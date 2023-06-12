import { Box, Grow, Paper, Popper, TextField, Typography, styled } from '@mui/material'
import React, { useState } from 'react'
import Calendar from './Calendar'
import { InsertInvitation } from '@mui/icons-material';
import moment from 'moment';


const CustomTextField = styled((props) => (
  <TextField disableGutters elevation={0} square {...props} InputProps={{
    endAdornment: <InsertInvitation />
  }} />
))(({ theme }) => ({
  fontSize: '13px',
  borderRadius: '7px'
}));
function CalendarDialog() {
  const anchorRef = React.useRef(null);
  const [open, setOpen] = useState(false)
  const dateFrom = null
  const dateTo = null

  return (
    <div ref={anchorRef}>
      <Box display={'flex'} flexDirection={'column'} gap={'5px'}>

        <Typography fontSize={'small'} color={'grey'} >
          Select Date:
        </Typography>

        <CustomTextField
          onClick={() => {
            setOpen(true)
          }}
          size={'small'}

          value={
            Boolean(dateFrom) && !Boolean(dateTo)
              ? String(moment(String((dateFrom))).format('DD/MM/YY'))
              :
              Boolean(dateTo)
                ? `${moment(String((dateFrom))).format('DD/MM/YY')} - ${moment(String((dateTo))).format('DD/MM/YY')}`
                : ''
          }
        />
      </Box>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement={"bottom-start"}
        disablePortal={false}
        style={{ zIndex: 99999, paddingTop: '17px' }}

        modifiers={{
          flip: {
            enabled: true
          },
          preventOverflow: {
            enabled: true,
            boundariesElement: 'scrollParent'
          }
        }}
        disableEnforceFocus
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom'

            }}
          >
            <Box
              component={Paper}
              p={'20px'}
              sx={{ borderRadius: '30px' }}
              width={'501px'}
              boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
            >
              <Calendar
                handleReset={() => { }}
                stateSelectedDate={() => { }}
                setStateSelectedDate={() => { }}
                stateSelectedRange={null} setStateSelectedRange={() => { }}
                stateIsFlexible={null} setStateIsFlexible={() => { }}
                setStateIsDynamicDate={() => { }} stateIsDynamicDate={null}

              />

            </Box>
          </Grow>
        )}
      </Popper></div>
  )
}

export default CalendarDialog