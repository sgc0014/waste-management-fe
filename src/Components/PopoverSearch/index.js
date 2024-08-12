import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

import {
  Chip,
  Divider,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  TextField,
} from "@mui/material";

// import "./custom.css";

// import Test from '../../../assets/images/Marker.png';
import {
  Check,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Search,
} from "@mui/icons-material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme }) => ({
  background: "#F8F8F8",
  color: "#fff",
  border: `1px solid #E9E9ED`,
  height: "36px",
}));
const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#7E8299",
  fontSize: "12px",
  lineHeight: "19.5px",
}));
const PopoverSearch = ({
  title,
  value,
  subtitle,
  showSubtitle = false,
  onClick,
  selected,
  handleSearch,
  noSearch = false,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const {t:translate} = useTranslation()

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  const selectVehicle = (value) => {
    onClick(value);
  };
  return (
    <Box
      display="flex"
      alignItems={"center"}
      gap={"2px"}
      flexDirection={"row"}
      style={{
        direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        textAlign:
          localStorage.getItem("language") === "he" ? "right" : "unset",
      }}
    >
      <StyledChip
        onClick={handleClick}
        label={
          <Box display={"inline-flex"} gap={"5px"} pt={"4px"}>
            <StyledTypo variant="body2" color="text.secondary">
              {`${title}`}
            </StyledTypo>
            {
              <StyledTypo
                style={{ fontWeight: 700 }}
                variant="body2"
                color="text.secondary"
              >
                {subtitle ? translate(subtitle):subtitle}
              </StyledTypo>
            }
            {open ? (
              <KeyboardArrowUp
                sx={{
                  paddingBottom: "3px",
                  marginLeft: "3px",
                  fill: (theme) => theme.palette.grey.dark,
                  color: (theme) => theme.palette.grey.dark,
                }}
              />
            ) : (
              <KeyboardArrowDown
                sx={{
                  paddingBottom: "3px",
                  marginLeft: "3px",
                  fill: (theme) => theme.palette.grey.dark,
                  color: (theme) => theme.palette.grey.dark,
                }}
              />
            )}
          </Box>
        }
      />
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 40,
          horizontal: "left",
        }}
        disableScrollLock={true}
      >
        <Box p={"10px"}
         style={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          textAlign:
            localStorage.getItem("language") === "he" ? "right" : "unset",
        }}
        maxWidth={"290px"} minWidth={"233px"}>
          <Box p={"5px 0"}>
            <Typography level="h2" fontSize="md">
              {showSubtitle ?subtitle.length ? translate(subtitle ?? '') : subtitle : translate(title ?? '')}
            </Typography>
          </Box>
          <Divider />
          {!noSearch && (
            <TextField
              value={searchValue}
              autoComplete="off"
              onChange={(e) => {
                setSearchValue(e.target.value);
                if (handleSearch) {
                  handleSearch(e.target.value);
                }
              }}
              variant="outlined"
              placeholder={translate("Search")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                style: {
                  height: "35px",
                  borderRadius: "7px",
                  marginTop: "10px",
                },
                autoComplete: "off",
              }}
              inputProps={{
                autoComplete: "off",
                id: "newText",
              }}
              fullWidth
            />
          )}
          <List
            style={{
              padding: "5px",
              maxHeight: "200px",
              overflow: "auto",
              direction:
                localStorage.getItem("language") === "he" ? "rtl" : "ltr",
              textAlign:
                localStorage.getItem("language") === "he" ? "right" : "unset",
            }}
          >
            {value &&
              value
                .filter((e) =>
                  !!searchValue.length
                    ? String(e?.name ?? e)
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    : true
                )
                .map((d) => {
                  const isSelected = selected?.includes(
                    d?.name ?? d?.value ?? d
                  );
                  return (
                    <ListItemButton
                    style={{
                      direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                      textAlign:
                        localStorage.getItem("language") === "he" ? "right" : "unset",
                    }}
                    >
                      <ListItemText
                        onClick={() => selectVehicle(d)}
                        sx={{
                          padding: "2px 0",
                          cursor: "pointer",
                          color: (theme) =>
                            isSelected
                              ? theme.palette.success.main
                              : theme.palette.text.primary,
                        }}
                      >
                        {d?.name ?? d}
                      </ListItemText>
                      {isSelected && (
                        <ListItemIcon>
                          <Check color={"success"} />
                        </ListItemIcon>
                      )}
                    </ListItemButton>
                  );
                })}
          </List>
        </Box>
      </Popover>
    </Box>
  );
};

export default PopoverSearch;
