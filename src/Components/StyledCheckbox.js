import { Checkbox } from "@mui/material";
import { styled } from "@mui/system";

export const StyledCheckbox = styled((props) => {
  const { isActive, ...other } = props;
  return <Checkbox {...other} />;
})(({ theme, isActive }) => ({
  borderRadius: '4px',

}));