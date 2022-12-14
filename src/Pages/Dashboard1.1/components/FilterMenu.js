import { Button, FormControl, FormLabel, Grid, MenuItem, OutlinedInput, Select, Typography } from '@mui/material';
import { Box, useTheme } from '@mui/system';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setFilter } from '../../../Redux/Action/filterAction';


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
function FilterMenu({ open, handleClose }) {

  const theme = useTheme();

  const [averageOption, setAverageOption] = React.useState('Average Bin');
  const [personName, setPersonName] = React.useState([]);
  const [filterCity, setFilterCity] = React.useState([]);
  const [filterZone, setFilterZone] = React.useState([]);
  const [filterVechile, setFilterVechile] = React.useState([]);



  const { zones, destinations, vechiles } = useSelector((state) => state.filterReducer);



  const dispatch = useDispatch()
  const handleCityFilter = (event, name) => {
    const {
      target: { value }
    } = event;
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
  return (
    <Box sx={{ p: 1 }}>
      <Typography sx={{ p: 2 }}>Filter Option</Typography>

      <Grid container direction="column" spacing={2}>
        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>City</FormLabel>
            
            <Select
              multiple
              displayEmpty
              value={filterCity}
              onChange={(e) => handleCityFilter(e, 'destination')}
              input={<OutlinedInput />}
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }

                return selected.join(', ');
              }}
              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >
              <MenuItem disabled value="">
                <em>Placeholder</em>
              </MenuItem>
              {destinations.map((name) => (
                <MenuItem
                  key={name}
                  value={name}
                  style={getStyles(name, filterCity, theme)}
                >
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Zones</FormLabel>
            <Select
              multiple
              displayEmpty
              value={filterZone}
              onChange={(e) => handleCityFilter(e, 'zone')}
              input={<OutlinedInput />}
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }

                return selected.join(', ');
              }}
              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >
              <MenuItem disabled value="">
                <em>Placeholder</em>
              </MenuItem>
              {zones.map((name) => (
                <MenuItem
                  key={name}
                  value={name}
                  style={getStyles(name, filterZone, theme)}
                >
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>Vechile</FormLabel>
            <Select
              multiple
              displayEmpty
              value={filterVechile}
              onChange={(e) => handleCityFilter(e, 'vechile')}
              input={<OutlinedInput />}
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }

                return selected.join(', ');
              }}
              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >
              <MenuItem disabled value="">
                <em>Placeholder</em>
              </MenuItem>
              {vechiles.map((name) => (
                <MenuItem
                  key={name}
                  value={name}
                  style={getStyles(name, filterVechile, theme)}
                >
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <Box sx={{ flexGrow: 1 }} />
        <Button
          variant="text"
          size="sm"
          color="primary"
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
    </Box>
  )
}

export default FilterMenu