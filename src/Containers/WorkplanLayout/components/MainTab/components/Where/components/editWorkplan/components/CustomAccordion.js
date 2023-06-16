import { Box, Collapse, Grid, Typography } from '@mui/material'
import React from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { translate } from '@/helpers/common';


function CustomAccordion({ children, title, date, isLast, value, }) {

  const handleChange = () => {

  };

  return (
    <Box>
      <Box>
        <Grid container spacing={'5px'} >
          <Grid item xs={4} >
            <Box onClick={() => handleChange()} display={'flex'} alignItems={'center'} justifyContent={'center'} width={'48px'} height={'48px'} sx={{ background: theme => theme.palette.grey7.main }} borderRadius={'7px'} >
              <KeyboardArrowDownIcon />
            </Box>
          </Grid>
          <Grid item xs={8}>
            <Box sx={!date ? { display: 'flex', alignItems: 'center', height: '100%' } : {}} cursor={'pointer'} onClick={() => handleChange()}>
              <Typography color={'black'}>{translate(title) ?? translate('Where')}</Typography>
              {date && <Typography fontSize={'small'} variant='subtitle2' color={'textSecondary'} >{date ?? ''} </Typography>
              }
            </Box>
          </Grid>


        </Grid>

      </Box>

    </Box>

  )
}

export default CustomAccordion