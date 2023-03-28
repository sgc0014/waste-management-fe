import { styled, TextField } from '@mui/material'
import React from 'react'

const StTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  borderRadius: '6.18px',
}));
function StyledTextfield(props) {
  return (
    <StTextField {...props} />
  )
}

export default StyledTextfield