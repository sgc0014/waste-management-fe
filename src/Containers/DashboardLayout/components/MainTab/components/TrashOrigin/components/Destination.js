
import {
  CheckCircle,
  Close,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search
} from '@mui/icons-material';
import {
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { styled } from '@mui/system';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : '#fff',
  color: active ? '#fff' : '#7E8299',
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid black`,
  height: '36px',
  minWidth: '86px',
  '&&:hover': {
    background: active ? theme.palette.primary.main : '#fff'
  },
  '&&:focus': {
    background: active ? theme.palette.primary.main : '#fff'
  }
}));
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
function Destinations({
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  stateDashboardType,
  handleFilter,
  stateGroupBy,
  setStateGroupBy
}) {
  const sliderRef = useRef();
  const {t:translate} = useTranslation()

  const { filterBy } = useSelector((state) => state.filterReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const [active, setActive] = useState('City');
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setOptions([
      {
        name: 'City',
        options: Cities,
        selected: selectedCity,
        setSelected: setSelectedCity
      },
      {
        name: 'Zone',
        options: Zones,
        selected: selectedZone,
        setSelected: setSelectedZone
      },
      {
        name: 'Region',
        options: Region,
        selected: stateSelectedRegion,
        setSelected: setSelectedRegion
      },
      {
        name: 'Site',
        options: Sites,
        selected: stateSelectedSite,
        setSelected: setSelectedSite
      }
    ]);
  }, [selectedCity, selectedZone, stateSelectedSite, stateSelectedRegion]);

  useEffect(() => {
   setActive(stateGroupBy?.name)
  }, [stateGroupBy])
  

  useEffect(() => {
    setActiveData(options.find((el) => el?.name === active));
  }, [active, options]);
  console.log('sliderRef', sliderRef);

  const scrollToLeft = () => {
    const sliderElement = sliderRef.current;

  if (sliderElement) {
    sliderElement.scrollTo({
      left: sliderElement.scrollLeft + 100,
      behavior: 'smooth',
    });
  }
  };

  const scrollToRight = () => {
    const sliderElement = sliderRef.current;

    if (sliderElement) {
      sliderElement.scrollTo({
        left: sliderElement.scrollLeft - 100,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Box>
      <Box margin={'12px 0'}>
        <Typography1>{translate('Select Area')}</Typography1>
      </Box>
      <Box
        display={'flex'}
        justifyContent={'space-between'}
        alignItems={'center'}
        gap={'10px'}
        mb={'15px'}
      >
        <Box
          display="flex"
          alignItems="center"
          gap={'5px'}
          maxWidth={'100%'}
          overflow="auto"
          paddingBottom={'21px'}
          margin={'12px 0'}
        >
          {options.map((d) => (
            <StyledChip
              label={translate(d?.name)}
              active={active === d?.name}
              onClick={() => {
                setActive(d?.name);
                
              }}
            />
          ))}
        </Box>
        <TextField
          sx={{ maxWidth: '160px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: '33px'
            }
          }}
          placeholder={translate('Search')}
        />
      </Box>
      <Box position={'relative'}>
        <Box position={'absolute'} left={'1px'} top={'32px'}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToRight}>
            <KeyboardArrowLeft />
          </IconButton>
          {/* )} */}
        </Box>
        <Box position={'absolute'} right={'1px'} top={'32px'}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToLeft}>
            <KeyboardArrowRight />
          </IconButton>
          {/* )} */}
        </Box>
        <Box
          ml={'51px'}
          mr={'51px'}
          pb={'25px'}
          display={'flex'}
          alignItems={'center'}
          gap={'8px'}
          maxHeight={'189px'}
          overflow={'auto'}
          maxWidth={'820px'}
          ref={sliderRef}
        >
          {activeData &&
            activeData.options &&
            activeData?.options
              .filter((el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let selected = activeData.selected;
                let setSelected = activeData.setSelected;
                return (
                  <Box key={item?.id} sx={{ cursor: 'pointer' }}>
                    <Box
                      display="flex"
                      justifyContent={'center'}
                      alignItems="center"
                      width="94px"
                      borderRadius={'12px'}
                      height="94px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={'0 auto'}
                      sx={{
                        border: selected?.includes(item?.name)
                          ? '1px solid '
                          : 'none',
                        borderColor: selected?.includes(item?.name)
                          ? 'success.main'
                          : 'none'
                      }}
                      onClick={() => {
                        console.log('selected', selected, item);
                        if (selected?.includes(item?.name)) {
                          setSelected(
                            selected.filter((name) => name !== item?.name)
                          );
                        } else {
                          setStateGroupBy(filterBy.find(data => data?.name === active) ?? filterBy[0]?.name)
                          setSelected([...selected, item?.name]);
                        }
                        // handleFilter(false)
                      }}
                    >
                      <Typography3
                        color={
                          selected?.includes(item?.name)
                            ? 'success.main'
                            : 'black'
                        }
                        variant="body1"
                      >
                        {translate(item?.name).slice(0, 2).toUpperCase()}
                      </Typography3>
                      {selected?.includes(item?.name) && (
                        <CheckCircle
                          sx={{
                            color: 'success.main',
                            position: 'absolute',
                            bottom: '6px',
                            right: '4px'
                          }}
                        />
                      )}
                      {selected?.includes(item?.name) && (
                        <IconButton
                          sx={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            bgcolor: '#E6E6E6'
                          }}
                        >
                          <Close
                            sx={{
                              color: 'text.primary',
                              fontSize: '12px'
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={translate(item.name)}>
                      <Typography
                        color={
                          selected?.includes(item) ? 'success.main' : 'black'
                        }
                        sx={{
                          fontSize: '12px',
                          maxWidth: '97px',
                          margin: '0 auto',
                          minHeight:'36px'
                        }}
                      >
                        {translate(item?.name)?.slice(0, 15)}{' '}
                        {item?.name.length >= 12 ? '...' : ''}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })}
        </Box>
      </Box>
    </Box>
  );
}

export default Destinations;
