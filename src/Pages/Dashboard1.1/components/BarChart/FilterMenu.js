import { Autocomplete, Button, Divider, FormControl, FormLabel, Grid, TextField, Typography } from '@mui/material';
import { Box, } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { filterStart, setFilter } from '../../../../Redux/Action/filterAction';
import { useTranslation } from 'react-i18next';



const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 150
    }
  }
};

function FilterMenu({ handleClose, selectedSort, setSelectedSort }) {
  const {t:translate} = useTranslation()

  const [selectedMenu, setSelectedMenu] = useState('')

  const dispatch = useDispatch()

  useEffect(() => {
    if (selectedSort) {
      setSelectedMenu(`Top ${selectedSort}`)
    }
  }, [selectedSort])



  const handleReset = () => {
    setSelectedSort(null)
    setSelectedMenu('')
    handleClose()


  }
  const handleApply = () => {
    if (!!selectedMenu.length) {
      if (selectedMenu.includes('6')) {
        setSelectedSort(6)

      }
      if (selectedMenu.includes('5')) {
        setSelectedSort(5)

      }
      if (selectedMenu.includes('4')) {
        setSelectedSort(4)

      }
    }
    handleClose()
    // dispatch(filterStart())
  }

  const sortOptions = [
    'Top 6',
    'Top 5',
    'Top 4',

  ]

  return (
    <Box sx={{ p: 1,
      direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
           }}>
      <Typography sx={{ p: 2 }}>{translate("Filter Option")}</Typography>
      <Divider />
      <Grid container direction="column" spacing={2}>

        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>{translate("Sort")}</FormLabel>
            <Autocomplete
              fullWidth
              id="vechile-select-demo"
              options={sortOptions}
              autoHighlight
              getOptionLabel={(option) => option}
              value={selectedMenu}
              onChange={(e, value) => {
                setSelectedMenu(value)

              }}
             
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                    placeholder: "Top 6"

                  }}
                />
              )}
            />

          </FormControl>
        </Grid>

      </Grid>

      <Box mt={'50px'} sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <Box sx={{ flexGrow: 1 }} />
        <Button
          variant="contained"
          size="sm"
          color="secondary"
          aria-label="Explore Bahamas Islands"
          onClick={handleReset}
        >
          {translate("Reset")}
        </Button>
        <Button
          variant="contained"
          size="sm"
          color="primary"
          aria-label="Explore Bahamas Islands"
          sx={{ ml: '12px', fontWeight: 600 }}
          onClick={handleApply}
        >
          {translate("Apply")}
        </Button>
      </Box>
    </Box >
  )
}

export default FilterMenu