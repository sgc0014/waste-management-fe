import { Autocomplete, Button, Divider, FormControl, FormLabel, Grid, MenuItem, OutlinedInput, Select, TextField, Typography } from '@mui/material';
import { Box, useTheme } from '@mui/system';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setFilter } from '../../../../Redux/Action/filterAction';
import moment from 'moment';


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

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder'
];

function getStyles(name, personName, theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium
  };
}
function FilterMenu({ open, handleClose, dateFilter = false }) {

  const theme = useTheme();

  const [averageOption, setAverageOption] = React.useState('Average Bin');
  const [personName, setPersonName] = React.useState([]);
  const [filterCity, setFilterCity] = React.useState([]);
  const [filterDate, setFilterDate] = React.useState('');
  const [filterZone, setFilterZone] = React.useState([]);
  const [filterVechile, setFilterVechile] = React.useState([]);




  const { zones, destinations, vechiles, selectedCity, selectedZone, selectedVechile, selectedRange } = useSelector((state) => state.filterReducer);

  useEffect(() => {
    setFilterCity(selectedCity)
    setFilterZone(selectedZone)
    setFilterVechile(selectedVechile)
    setFilterDate(selectedRange?.name)

  }, [selectedCity, selectedVechile, selectedZone, selectedRange])

  const dispatch = useDispatch()

  const handleCityFilter = (value, name, dateType) => {

    if (name === 'destination') {

      dispatch(
        setFilter({
          name: 'selectedCity',
          value: value
        })
      );
      setFilterCity(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }
    if (name === 'vechile') {
      dispatch(
        setFilter({
          name: 'selectedVechile',
          value: value
        })
      );
      setFilterVechile(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }
    if (name === 'zone') {
      dispatch(
        setFilter({
          name: 'selectedZone',
          value: value
        })
      );
      setFilterZone(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }
    if (name === 'date') {
      console.log('value', value)
      dispatch(setFilter(
        {
          name: "selectedDate",
          value: {
            name: '2022',
            dateFrom: value[0].format('YYYY-MM-DD'),
            dateTo: value[1].format('YYYY-MM-DD')
          }
        }))
      dispatch(setFilter(
        {
          name: "selectedRange",
          value: {
            name: dateType
          }
        }))

    }

  };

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

  const calendarChip = [
    {
      name: 'Last Week',
      value: [
        moment().subtract(7, 'days'),
        moment(),

      ]
    },
    {
      name: 'Last Month',
      value: [
        moment().subtract(30, 'days'),
        moment(),

      ]
    },

  ]
  return (
    <Box sx={{ p: 1 }}>
      <Typography sx={{ p: 2 }}>Filter Option</Typography>
      <Divider />
      <Grid container direction="column" spacing={2}>
        {dateFilter && <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Date</FormLabel>
            <Select
              size="small"
              displayEmpty
              value={filterDate}
              onChange={(e) => {

                setFilterDate(e.target.value)

                const selectedDate = calendarChip.find(el => el.name === e.target.value)
                if (selectedDate) {
                  handleCityFilter(selectedDate?.value, 'date', selectedDate?.name)

                }
              }}
              input={<OutlinedInput />}

              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >

              {calendarChip.map((date) => (
                <MenuItem
                  key={date?.name}
                  value={date?.name}
                >
                  {date?.name}
                </MenuItem>
              ))}
            </Select>

          </FormControl>
        </Grid>}
        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>City</FormLabel>
            <Autocomplete
              multiple
              fullWidth
              id="destination-select-demo"
              options={destinations}
              autoHighlight
              getOptionLabel={(option) => option}
              value={filterCity}
              onChange={(e, value) => {
                handleCityFilter(value, 'destination')
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                  }}
                />
              )}
            />

          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Zones</FormLabel>
            <Autocomplete
              multiple
              fullWidth
              id="zone-select-demo"
              options={zones}
              autoHighlight
              getOptionLabel={(option) => option}
              value={filterZone}
              onChange={(e, value) => {
                handleCityFilter(value, 'zone')
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                  }}
                />
              )}
            />

          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Vechile</FormLabel>
            <Autocomplete
              multiple
              fullWidth
              id="vechile-select-demo"
              options={vechiles}
              autoHighlight
              getOptionLabel={(option) => option}
              value={filterVechile}
              onChange={(e, value) => {
                handleCityFilter(value, 'vechile')
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                  }}
                />
              )}
            />

          </FormControl>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <Box sx={{ flexGrow: 1 }} />
        <Button
          variant="contained"
          size="sm"
          color="secondary"
          aria-label="Explore Bahamas Islands"
          sx={{ ml: 'auto' }}
          onClick={handleReset}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          size="sm"
          color="primary"
          aria-label="Explore Bahamas Islands"
          sx={{ ml: 'auto', fontWeight: 600 }}
          onClick={handleApply}
        >
          Apply
        </Button>
      </Box>
    </Box >
  )
}

export default FilterMenu