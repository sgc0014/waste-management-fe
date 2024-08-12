import { Button, ClickAwayListener, Grow, Paper, Popover, Popper } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import Calendar from '../Containers/WorkplanLayout/components/MainTab/components/workplan/When/Calendar';
import { useTranslation } from 'react-i18next';


function CalendarComponent({ }) {

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedOptions, setSelectedOptions] = React.useState([]);



  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (e) => {
    console.log('sdsd', e)
    if (e && ((e.target && e.target.id === 'calendar') || e.target.localName === 'body')) {
      return
    }
    setAnchorEl(null);
  };
  const {t:translate} = useTranslation()


  return (
    <div>
      <Button id="calendar" onClick={handleClick} variant='contained' color={'secondary'} >{translate("Set Again")}</Button>

      <ClickAwayListener onClickAway={handleClose}>

        <Popper
          disableEnforceFocus
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          placement="bottom"
          transformOrigin='center center'
          style={{ zIndex: 1300 }}
        >

          <Box
            component={Paper}
            p={'20px'}
            sx={{ borderRadius: '30px' }}
            width={'860px'}
            boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
          >
            <Calendar />

          </Box>

        </Popper>
      </ClickAwayListener>

    </div>

  )
}

export default CalendarComponent