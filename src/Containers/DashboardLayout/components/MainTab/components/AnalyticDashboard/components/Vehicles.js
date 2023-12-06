import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import { Box, Chip, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import { useRef, useState } from 'react';

const StyledChip1 = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.success1.main : '#fff',
  color: active ? '#fff' : '#7E8299',
  border: active
    ? `1px solid ${theme.palette.success1.main}`
    : `1px solid black`,
  height: '36px',
  minWidth: '86px',
  '&&:hover': {
    background: active ? theme.palette.success1.main : '#fff'
  },
  '&&:focus': {
    background: active ? theme.palette.success1.main : '#fff'
  }
}));

function Vehicles({ selectedVechile, setSelectedVechile, options }) {
  const sliderRef = useRef();

  const [search, setSearch] = useState('');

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
      <Box position={'relative'}>
        <Box position={'absolute'} left={'1px'} top={'0'}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToRight}>
            <KeyboardArrowLeft />
          </IconButton>
          {/* )} */}
        </Box>
        <Box position={'absolute'} right={'1px'} top={'0'}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToLeft}>
            <KeyboardArrowRight />
          </IconButton>
          {/* )} */}
        </Box>
        <Box
          display={'flex'}
          alignItems={'center'}
          gap={'8px'}
          overflow={'auto'}
          maxWidth={'820px'}
          ref={sliderRef}
          margin={'0 38px'}
          pb={'30px'}
        >
          {options
            .filter(
              (el) =>
                el?.vehicle_name
                  ?.toLowerCase()
                  .includes(search.toLowerCase()) ??
                el?.name?.toLowerCase().includes(search.toLowerCase()) ??
                el?.toLowerCase().includes(search.toLowerCase())
            )
            .map((item) => {
              const label = item?.vehicle_name ?? item?.name ?? item;
              let selected = selectedVechile.includes(label);

              return (
                <StyledChip1
                  label={label}
                  active={selected}
                  onClick={() => {
                    if (selected) {
                      setSelectedVechile(
                        selectedVechile.filter((name) => name !== label)
                      );
                    } else {
                      setSelectedVechile([...selectedVechile, label]);
                    }
                  }}
                />
              );
            })}
        </Box>
      </Box>
    </Box>
  );
}

export default Vehicles;
