import { Autocomplete, Button, Divider, FormControl, FormLabel, Grid, TextField, Typography } from '@mui/material';
import { Box, } from '@mui/system';
import React from 'react';
import { useDispatch } from 'react-redux';
import { filterStart, setFilter } from '../../../../Redux/Action/filterAction';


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

function FilterMenu({ handleClose, }) {


  const [selectedSort, setSelectedSort] = React.useState('');

  const dispatch = useDispatch()


  const handleReset = () => {
    dispatch(
      setFilter({
        name: 'selectedCity',
        value: []
      })
    );
    dispatch(
      setFilter({
        name: 'selectedVechile',
        value: []
      })
    );
    dispatch(
      setFilter({
        name: 'selectedZone',
        value: []
      })
    );
  }
  const handleApply = () => {
    handleClose()
    dispatch(filterStart())
  }

  const sortOptions = [
    'Top 6',
    'Top 5',
    'Top 4',

  ]

  return (
    <Box sx={{ p: 1 }}>
      <Typography sx={{ p: 2 }}>Filter Option</Typography>
      <Divider />
      <Grid container direction="column" spacing={2}>

        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Sort</FormLabel>
            <Autocomplete
              fullWidth
              id="vechile-select-demo"
              options={sortOptions}
              autoHighlight
              getOptionLabel={(option) => option}
              value={selectedSort}
              onChange={(e, value) => {
                setSelectedSort(value)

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
          Reset
        </Button>
        <Button
          variant="contained"
          size="sm"
          color="primary"
          aria-label="Explore Bahamas Islands"
          sx={{ ml: '12px', fontWeight: 600 }}
          onClick={handleApply}
        >
          Apply
        </Button>
      </Box>
    </Box >
  )
}

export default FilterMenu