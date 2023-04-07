import React from 'react'
import { Button, Tab, Tabs, Typography, styled } from '@mui/material'

const FavoriteButtonStyled = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'favoriteSelected'
})(({ theme, favoriteSelected }) => ({
  border: '1px solid #EBEBEB',
  borderRadius: '40px',
  background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',
  '&:hover': {
    borderRadius: '40px',

    background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',

  }
}));
function FavoriteButton(props) {
  return (
    <FavoriteButtonStyled {...props}>{props?.children}</FavoriteButtonStyled>
  )
}

export default FavoriteButton