import { Favorite, FavoriteBorder } from '@mui/icons-material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
import DoneIcon from '@mui/icons-material/Done';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import SearchIcon from '@mui/icons-material/Search';
import {
  Button,
  Checkbox,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  ListItemText,
  MenuItem,
  Typography as MuiTypography,
  OutlinedInput,
  Select,
  TextField,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import React, { Fragment, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import darkCharger from '../../../../../assets/images/darkCharger.svg';
import successCharger from '../../../../../assets/images/successCharger.svg';
import darkBar from '../../../../../assets/images/darkBar.svg';
import sucessBar from '../../../../../assets/images/sucessBar.svg';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '11px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: active ? theme.palette.success.main : '#B5B5C3'
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '18.75px'
}));
function DestinationFilter({
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile
}) {
  const [searchCity, setSearchCity] = useState('');
  const [searchZone, setSearchZone] = useState('');
  const [searchVechile, setSearchVechile] = useState('');

  const { destinations, zones, vechiles } = useSelector(
    (state) => state.filterReducer
  );

  const handleSelectAll = (name, value) => {
    if (name.toLowerCase().includes('city')) {
      setSelectedCity(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchCity.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes('zone')) {
      setSelectedZone(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchZone.toLowerCase())
        )
      );
    } else {
      setSelectedVechile(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchVechile.toLowerCase())
        )
      );
    }
  };

  const [favoriteMode, setFavoriteMode] = useState(false);

  return (
    <Grid container spacing={1}>
      {favoriteMode ? (
        <Fragment>
          <Grid
            item
            xs={6}
            sx={{
              borderRight: '1px solid #EBEBEB',
              paddingRight: '15px'
            }}
          >
            <FavoriteSection />
          </Grid>
          <Grid
            item
            xs={6}
            sx={{
              borderRight: '1px solid #EBEBEB',
              paddingRight: '15px'
            }}
          >
            <CitySection
              selectedCity={selectedCity}
              destinations={destinations}
              searchCity={searchCity}
              setSearchCity={setSearchCity}
              handleSelectAll={handleSelectAll}
              setSelectedCity={setSelectedCity}
            />
            <Box pt={'26px'} textAlign={'end'}>
              <Button
                onClick={() => {
                  setFavoriteMode(!favoriteMode);
                }}
                endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}
              >
                <Typography5 sx={{ color: '#717171' }}>
                  Select City, Zone, Vehicle
                </Typography5>
              </Button>
            </Box>
          </Grid>
        </Fragment>
      ) : (
        <Fragment>
          <Grid
            item
            xs={4}
            sx={{
              borderRight: '1px solid #EBEBEB',
              paddingRight: '15px'
            }}
          >
            <CitySection
              selectedCity={selectedCity}
              destinations={destinations}
              searchCity={searchCity}
              setSearchCity={setSearchCity}
              handleSelectAll={handleSelectAll}
              setSelectedCity={setSelectedCity}
            />
          </Grid>
          <Grid
            item
            xs={4}
            sx={{
              borderRight: '1px solid #EBEBEB',
              paddingRight: '15px'
            }}
          >
            <ZoneSection
              selectedZone={selectedZone}
              zones={zones}
              searchZone={searchZone}
              setSelectedZone={setSelectedZone}
              handleSelectAll={handleSelectAll}
              setSearchZone={setSearchZone}
            />
          </Grid>
          <Grid item xs={4} sx={{ paddingRight: '15px' }}>
            <VehicleSection
              selectedVechile={selectedVechile}
              vechiles={vechiles}
              searchVechile={searchVechile}
              setSelectedVechile={setSelectedVechile}
              handleSelectAll={handleSelectAll}
              setSearchVechile={setSearchVechile}
            />
            <Box pt={'26px'} textAlign={'end'}>
              <Button
                onClick={() => {
                  setFavoriteMode(!favoriteMode);
                }}
                endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}
              >
                <Typography5 sx={{ color: '#717171' }}>
                  Favorite list
                </Typography5>
              </Button>
            </Box>
          </Grid>
        </Fragment>
      )}
    </Grid>
  );
}
const FavoriteSection = () => {
  const [personName, setPersonName] = React.useState([]);

  const handleChange = (event) => {
    const {
      target: { value }
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value
    );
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

  return (
    <Fragment>
      <FavoriteHeader />
      <Box
        display="flex"
        flexDirection={'column'}
        gap={'24px'}
        sx={{
          height: '348px',
          overflow: 'auto'
        }}
      >
        <Box
          display="flex"
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Box display="flex" alignItems={'center'} gap={'12px'}>
            <Box
              display="flex"
              justifyContent={'center'}
              alignItems="center"
              width="48px"
              borderRadius={'12px'}
              height="48px"
              bgcolor="#F8F8F8"
              sx={{
                border: '1px solid',
                borderColor: 'success.main'
              }}
            >
              <img
                src={successCharger}
                sx={{
                  color: 'success.main',
                  width: '90px',
                  height: '40px'
                }}
              />
            </Box>
            <Box display={'flex'} flexDirection={'column'}>
              <Typography4 color={'success.main'}>123 </Typography4>
              <Typography4
                sx={{ fontSize: '12px', fontWeight: '500' }}
                color={'grey1.main'}
              >
                123 (1) city (1) vehicle
              </Typography4>
            </Box>
          </Box>
          <FormControl sx={{ m: 1, width: 300 }}>
            <Select
              labelId="demo-multiple-checkbox-label"
              id="demo-multiple-checkbox"
              multiple
              value={personName}
              onChange={handleChange}
              input={<OutlinedInput label="Tag" />}
              renderValue={(selected) => selected.join(', ')}
              MenuProps={MenuProps}
            >
              {names.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox checked={personName.indexOf(name) > -1} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box display="flex" alignItems={'center'} gap={'12px'}>
          <Box
            display="flex"
            justifyContent={'center'}
            alignItems="center"
            width="48px"
            borderRadius={'12px'}
            height="48px"
            bgcolor="#F8F8F8"
            sx={{
              border: '1px solid',
              borderColor: 'grey.main'
            }}
          >
            <img
              src={darkCharger}
              sx={{
                color: 'black',
                width: '90px',
                height: '40px'
              }}
            />
          </Box>
          <Box display={'flex'} flexDirection={'column'}>
            <Typography4 color={'black'}>123 </Typography4>
            <Typography4
              sx={{ fontSize: '12px', fontWeight: '500' }}
              color={'grey1.main'}
            >
              123 (1) city (1) vehicle
            </Typography4>
          </Box>
        </Box>
        <Box display="flex" alignItems={'center'} gap={'12px'}>
          <Box
            display="flex"
            justifyContent={'center'}
            alignItems="center"
            width="48px"
            borderRadius={'12px'}
            height="48px"
            bgcolor="#F8F8F8"
            sx={{
              border: '1px solid',
              borderColor: 'grey.main'
            }}
          >
            <img
              src={darkBar}
              sx={{
                color: 'black',
                width: '90px',
                height: '40px'
              }}
            />
          </Box>
          <Box display={'flex'} flexDirection={'column'}>
            <Typography4 color={'black'}>123 </Typography4>
            <Typography4
              sx={{ fontSize: '12px', fontWeight: '500' }}
              color={'grey1.main'}
            >
              123 (1) city (1) vehicle
            </Typography4>
          </Box>
        </Box>
        <Box display="flex" alignItems={'center'} gap={'12px'}>
          <Box
            display="flex"
            justifyContent={'center'}
            alignItems="center"
            width="48px"
            borderRadius={'12px'}
            height="48px"
            bgcolor="#F8F8F8"
            sx={{
              border: '1px solid',
              borderColor: 'success.main'
            }}
          >
            <img
              src={sucessBar}
              sx={{
                width: '90px',
                height: '40px'
              }}
            />
          </Box>
          <Box display={'flex'} flexDirection={'column'}>
            <Typography4 color={'success.main'}>123 </Typography4>
            <Typography4
              sx={{ fontSize: '12px', fontWeight: '500' }}
              color={'grey1.main'}
            >
              123 (1) city (1) vehicle
            </Typography4>
          </Box>
        </Box>
      </Box>
    </Fragment>
  );
};

const FavoriteHeader = () => {
  return (
    <Box
      display={'flex'}
      alignItems="center"
      width={'100%'}
      pb={'20px'}
      gap={'21px'}
    >
      <Typography3>Your Favorites (4)</Typography3>
      <Box display={'flex'} alignItems="center" s gap={'14px'}>
        <Button variant="text" onClick={() => {}}>
          <Typography5>Dashboard</Typography5>
        </Button>
        <Box
          width={'2px'}
          height={'2px'}
          sx={{ background: '#717171', borderRadius: '50%' }}
        />
        <Button variant="text" onClick={() => {}}>
          <Typography5>Power Filter</Typography5>
        </Button>
        <Box
          width={'2px'}
          height={'2px'}
          sx={{ background: '#717171', borderRadius: '50%' }}
        />

        <Button variant="text" onClick={() => {}}>
          <Typography5 active={true}>All</Typography5>
        </Button>
      </Box>
      <Box flex={1} textAlign={'end'}>
        <IconButton>
          {/* <FavoriteBorder sx={{ fill: 'black' }} /> */}
          <Favorite fontSize="small" sx={{ fill: 'black' }} />
        </IconButton>
      </Box>
    </Box>
  );
};
const CitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSearchCity,
  handleSelectAll,
  setSelectedCity
}) => {
  return (
    <Fragment>
      <DestinationHeader
        selected={selectedCity}
        options={destinations}
        value={searchCity}
        setValue={setSearchCity}
        header={'Select city'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
      />
      <Grid
        sx={{
          paddingTop: '20px',
          height: '348px',
          overflow: 'auto'
        }}
        container
        spacing={1}
      >
        {destinations
          ?.filter((el) => el?.toLowerCase().includes(searchCity.toLowerCase()))
          .map((item) => (
            <Grid item xs={4} sx={{ cursor: 'pointer' }}>
              <Box
                display="flex"
                justifyContent={'center'}
                alignItems="center"
                width="100%"
                borderRadius={'12px'}
                height="124px"
                bgcolor="#F8F8F8"
                position="relative"
                sx={{
                  border: selectedCity.includes(item) ? '1px solid ' : 'none',
                  borderColor: selectedCity.includes(item)
                    ? 'success.main'
                    : 'none'
                }}
                onClick={() => {
                  if (selectedCity.includes(item)) {
                    setSelectedCity(
                      selectedCity.filter((name) => name !== item)
                    );
                  } else {
                    setSelectedCity([...selectedCity, item]);
                  }
                }}
              >
                <Typography3
                  color={
                    selectedCity?.includes(item) ? 'success.main' : 'black'
                  }
                  variant="body1"
                >
                  {item.slice(0, 2).toUpperCase()}
                </Typography3>
                {selectedCity?.includes(item) && (
                  <CheckCircleIcon
                    sx={{
                      color: 'success.main',
                      position: 'absolute',
                      bottom: '6px',
                      right: '4px'
                    }}
                  />
                )}
                {selectedCity?.includes(item) && (
                  <IconButton
                    sx={{
                      position: 'absolute',
                      top: '2px',
                      right: '2px',
                      bgcolor: '#E6E6E6'
                    }}
                  >
                    <CloseIcon
                      sx={{
                        color: 'text.primary',
                        fontSize: '12px'
                      }}
                    />
                  </IconButton>
                )}
              </Box>
              <Typography
                color={selectedCity?.includes(item) ? 'success.main' : 'black'}
                sx={{ fontSize: '12px' }}
              >
                {item}
              </Typography>
            </Grid>
          ))}
      </Grid>
      <Box pt={'26px'}>
        <Typography5 sx={{ color: '#717171' }}>
          {selectedCity.length} City selected : {selectedCity?.join(',')}
        </Typography5>
      </Box>
    </Fragment>
  );
};
const ZoneSection = ({
  selectedZone,
  zones,
  searchZone,
  setSelectedZone,
  handleSelectAll,
  setSearchZone
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchZone}
        setValue={setSearchZone}
        flexDirection={'column'}
        header={'Select Zone'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
        selected={selectedZone}
        options={zones}
      />
      <Box
        sx={{
          paddingTop: '12px',
          height: '348px',
          overflow: 'auto'
        }}
        display={'flex'}
        flexDirection={'column'}
        gap={'16px'}
      >
        {zones
          ?.filter((el) => el?.toLowerCase().includes(searchZone.toLowerCase()))
          .map((item) => (
            <Box
              sx={{ cursor: 'pointer' }}
              onClick={() => {
                if (selectedZone.includes(item)) {
                  setSelectedZone(selectedZone.filter((name) => name !== item));
                } else {
                  setSelectedZone([...selectedZone, item]);
                }
              }}
            >
              <Box display="flex" alignItems={'center'} gap={'12px'}>
                <Box
                  display="flex"
                  justifyContent={'center'}
                  alignItems="center"
                  width="48px"
                  borderRadius={'12px'}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedZone?.includes(item) ? '1px solid' : 'none',
                    borderColor: selectedZone?.includes(item)
                      ? 'success.main'
                      : 'none'
                  }}
                >
                  <FmdGoodIcon
                    sx={{
                      color: selectedZone?.includes(item)
                        ? 'success.main'
                        : 'black',
                      width: '12px',
                      height: '15px'
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedZone?.includes(item)
                      ? 'success.main'
                      : 'text.primary.main'
                  }
                >
                  {item}
                </Typography4>
                {selectedZone?.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: 'success.main' }} />
                  </IconButton>
                )}
                {selectedZone?.includes(item) && (
                  <IconButton sx={{ margin: '0 auto' }}>
                    <CloseIcon sx={{ width: '12px', height: '12px' }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={'26px'}>
        <Typography5 sx={{ color: '#717171' }}>
          {selectedZone.length} Zone selected : {selectedZone?.join(',')}
        </Typography5>
      </Box>
    </Fragment>
  );
};

const VehicleSection = ({
  selectedVechile,
  vechiles,
  searchVechile,
  setSelectedVechile,
  handleSelectAll,
  setSearchVechile
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchVechile}
        setValue={setSearchVechile}
        flexDirection={'column'}
        header={'Select Vechile'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
        selected={selectedVechile}
        options={vechiles}
      />

      <Box
        sx={{
          paddingTop: '12px',
          height: '348px',
          overflow: 'auto'
        }}
        display={'flex'}
        flexDirection={'column'}
        gap={'16px'}
      >
        {vechiles
          ?.filter((el) =>
            el?.toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: 'pointer' }}
              onClick={() => {
                if (selectedVechile.includes(item)) {
                  setSelectedVechile(
                    selectedVechile.filter((name) => name !== item)
                  );
                } else {
                  setSelectedVechile([...selectedVechile, item]);
                }
              }}
            >
              <Box display="flex" alignItems={'center'} gap={'12px'}>
                <Box
                  display="flex"
                  justifyContent={'center'}
                  alignItems="center"
                  width="48px"
                  borderRadius={'12px'}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedVechile.includes(item)
                      ? '1px solid'
                      : 'none',
                    borderColor: selectedVechile.includes(item)
                      ? 'success.main'
                      : 'none'
                  }}
                >
                  <DirectionsCarFilledIcon
                    sx={{
                      color: selectedVechile.includes(item)
                        ? 'success.main'
                        : 'black',
                      width: '12px',
                      height: '15px'
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedVechile.includes(item)
                      ? 'success.main'
                      : 'text.primary.main'
                  }
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: 'success.main' }} />
                  </IconButton>
                )}
                {selectedVechile.includes(item) && (
                  <IconButton sx={{ margin: '0 auto' }}>
                    <CloseIcon sx={{ width: '12px', height: '12px' }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={'26px'}>
        <Typography5 sx={{ color: '#717171' }}>
          {selectedVechile.length} Vehicle selected :{' '}
          {selectedVechile?.join(',')}
        </Typography5>
      </Box>
    </Fragment>
  );
};
const DestinationHeader = ({
  buttonText,
  header,
  flexDirection,
  value,
  setValue,
  handleSelectAll,
  selected,
  options
}) => {
  return (
    <Box
      display={'flex'}
      alignItems="center"
      width={'100%'}
      justifyContent={'space-between'}
      pb={'20px'}
    >
      <Box
        display={'flex'}
        alignItems={'center'}
        flexWrap={'wrap'}
        flexDirection={flexDirection ?? 'row'}
        gap={'2px'}
      >
        <Typography3>{header}</Typography3>
        <Button
          sx={{ padding: 0, marginTop: flexDirection ? '-10px' : '0' }}
          variant="text"
          onClick={() =>
            handleSelectAll(
              header,
              selected.length === options.length ? [] : options
            )
          }
        >
          <Typography5 sx={{ padding: 0 }}>
            {selected.length === options.length ? 'Deselect All' : 'Select All'}
          </Typography5>
        </Button>
      </Box>

      <TextField
        sx={{ maxWidth: '160px' }}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          style: {
            height: '33px'
          }
        }}
        placeholder={header ?? 'Search'}
      />
    </Box>
  );
};

export default DestinationFilter;
