import {
  Button,
  FormControlLabel,
  Popover,
  TextField,
  InputAdornment,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
import { Search } from "@mui/icons-material";
import { isArray } from "lodash";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";
import { StyledButton, CheckboxLabel } from "./SinglePolicy";

export const AddMoreTypes = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  hideSelectAll,
  title,
  driver = false,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(options);
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        {driver ? (
          <StyledButton onClick={handleClick}>
            <Typography
              style={{
                fontSize: "13px",
                textTransform: "none",
                color: "rgba(50, 146, 235, 1)",
              }}
            >
              Driver +
            </Typography>
          </StyledButton>
        ) : (
          <StyledButton onClick={handleClick}>
            <Typography style={{ fontSize: "13px", textTransform: "none" }}>
              Vehicle ID +
            </Typography>
          </StyledButton>
        )}
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box display={"flex"} flexDirection={"column"}>
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
            {selectedOptions.length === options.length
              ? translate("DESELECT ALL")
              : translate("SELECT ALL")}
          </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>
            <Box
              overflow={"scroll"}
              maxHeight={"157px"}
              display={"flex"}
              flexDirection={"column"}
            >
              {options &&
                isArray(options) &&
                options
                  .filter((el) =>
                    nestedOptions
                      ? el?.name.toLowerCase().includes(search.toLowerCase())
                      : el.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((head) => (
                    <FormControlLabel
                      sx={{}}
                      control={
                        <StyledCheckbox
                          color="primary"
                          isActive={selectedOptions.find(d=> d?.id === head?.id
                            
                          )}
                          checked={selectedOptions.find(d=> d?.id === head?.id
                            
                          )}
                          onClick={() =>
                            handleSelect(head)
                          }
                        />
                      }
                      label={
                        <CheckboxLabel>
                          {nestedOptions ? head?.name : head}
                        </CheckboxLabel>
                      }
                    />
                  ))}
            </Box>
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
