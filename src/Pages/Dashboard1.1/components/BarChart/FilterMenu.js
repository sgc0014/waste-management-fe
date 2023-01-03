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
function FilterMenu({ open, handleClose, dateFilter = false, filterByType }) {

  const theme = useTheme();

  const [averageOption, setAverageOption] = React.useState('Average Bin');
  const [personName, setPersonName] = React.useState([]);
  const [filterCity, setFilterCity] = React.useState([]);
  const [filterDate, setFilterDate] = React.useState('');
  const [filterZone, setFilterZone] = React.useState([]);
  const [filterVechile, setFilterVechile] = React.useState([]);
  const [selectedfilterBy, setSelectedfilterBy] = React.useState('');
  const [selectedSort, setSelectedSort] = React.useState('');






  const { zones, destinations, vechiles, selectedCity, selectedZone, selectedVechile, selectedRange, filterBy, group_by } = useSelector((state) => state.filterReducer);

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
        {filterByType && <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Select</FormLabel>
            <Autocomplete
              fullWidth
              id="vechile-select-demo"
              options={filterBy}
              autoHighlight
              getOptionLabel={(option) => option?.name}
              value={group_by}
              placeholder="City"
              onChange={(e, value) => {
                console.log(value)
                dispatch(
                  setFilter({
                    name: 'group_by',
                    value: value
                  })
                );
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                    placeholder: "City"

                  }}
                />
              )}
            />

          </FormControl>
        </Grid>}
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