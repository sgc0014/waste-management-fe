import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { countries } from '@/Helper';

export default function CountrySelect({ value, setValue }) {
  return (
    <Autocomplete
      id="country-select-demo"
      sx={{ width: 300 }}
      options={countries}
      autoHighlight
      single
      value={value ? value : undefined}
      onChange={(event, newValue) => {
        setValue(newValue);
      }}
      getOptionLabel={(option) => option.label}
      renderOption={(props, option) => (
        <Box
          component="li"
          sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
          {...props}
        >
          <img
            loading="lazy"
            width="20"
            srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
            src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
            alt=""
          />
          {option.label} ({option.code})
        </Box>
      )}
      renderInput={(params) => {
        params.InputLabelProps['disableUnderline'] = true;
        params.InputLabelProps['padding'] = '2px 4px 4px 4px';

        return (
          <TextField
            {...params}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password' // disable autocomplete and autofill,
            }}
            sx={{
              '.MuiOutlinedInput-root': {
                borderRadius: '30px'
              }
            }}
            variant="standard"
            size="small"
          />
        );
      }}
    />
  );
}
