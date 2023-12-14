import * as React from 'react';
// import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';


import { FormControlLabel, Popover, Typography, styled } from '@mui/material';
import { StyledCheckbox } from '../../../../../Components/StyledCheckbox';


const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme, }) => ({
  fontWeight: 400,
  fontSize: '14px',
  lineHeight: '19px',
  color: '#7E8299',
  textTransform: 'uppercase'
}));

function CustomSelect({
  options,
  handleClickOption,
  selected,
  title
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedOptions, setSelectedOptions] = React.useState([]);

  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected)
    }
  }, [selected])


  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (data) => {
    if (selectedOptions.find(el => el === data)) {
      setSelectedOptions(selectedOptions.filter(el => el !== data))
    } else {
      setSelectedOptions([...selectedOptions, data])

    }
  }


  return (
    <div>
      <Button sx={{ background: (theme) => theme.palette.grey2.main }}
        onClick={handleClick}
      >
        <Typography color={'black'} fontSize={'small'} textTransform={'capitalize'} >
          {title ?? "< New >"}
        </Typography>
      </Button>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        disableScrollLock={true}

        PaperProps={{
          sx: {
            boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)',
            borderRadius: '6px',
            marginTop: '6px',
            padding: '24px 2px 2px 19px',
            width: '209px',
          }
        }}
      >
        <Box>

          <Box overflow={'scroll'} maxHeight={'134px'} display={'flex'} flexDirection={'column'}>

            {options?.map(head => (
              <FormControlLabel sx={{

              }} control={<StyledCheckbox color="primary" isActive={selectedOptions.includes(head)} checked={selectedOptions.includes(head)} onClick={() => handleSelect(head)}
              />}
                label={<CheckboxLabel>{head}
                </CheckboxLabel>
                }
              />

            ))}
          </Box>

          <Box display={'flex'} gap={'10px'} alignItems={'center'} p={'5px 19px 10px 0'}>

            <Button fullWidth variant={'contained'} color="info" onClick={() => handleClickOption(selectedOptions)} >Add</Button>
          </Box>

        </Box>
      </Popover></div>
  )
}

export default CustomSelect