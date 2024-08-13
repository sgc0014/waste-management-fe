import { Box, Collapse, Grid, Typography } from '@mui/material'
import React from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTranslation } from 'react-i18next';


function CustomAccordion({ children, title, date, isLast, value, }) {
  const {t:translate} = useTranslation()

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
            <Box cursor={'pointer'} onClick={() => handleChange()}>
              <Typography color={'black'}>{translate(title) ?? ''}</Typography>
              <Typography fontSize={'small'} variant='subtitle2' color={'textSecondary'} >{date ?? 'Last Updated at 4:23 PM'} </Typography>

            </Box>
          </Grid>


        </Grid>

      </Box>

    </Box>

  )
}

export default CustomAccordion