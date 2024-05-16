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
import { KeyboardArrowLeft, KeyboardArrowRight, Search } from "@mui/icons-material";
import { isArray } from "lodash";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";
import { CheckboxLabel } from "./SinglePolicy";

export const AnchorPopOver = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
  name,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("options", options);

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
      if (selectedOptions.find((el) => String(el?.id) === String(data?.id))) {
        setSelectedOptions(
          selectedOptions.filter((el) => String(el?.id) !== String(data?.id))
        );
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
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box width={"100%"} sx={{ padding: "3px 10px" }}>
        <Box
          borderBottom={"1px solid #E2E2E2"}
          padding={"10px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          onClick={handleClick}
        >
          <Typography>{translate(name)} {`(${selected.length})`}</Typography>
       {localStorage.getItem("language") === "he" ? <KeyboardArrowLeft /> :   <KeyboardArrowRight />}
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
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
        <Box sx={{
            direction:localStorage.getItem("language") === "he" ? "rtl" : "ltr",

        }}>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
            {selectedOptions.length === options.length
              ? translate("DESELECT ALL")
              : translate("SELECT ALL")}
          </Button>} */}
              <Typography fontSize={"12px"}>{translate(title) ?? ""}</Typography>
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

            {options &&
              isArray(options) &&
              !!options.length &&
              options
                .filter((el) =>
                  nestedOptions && el?.name
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.find(
                          (d) => String(d?.id) === String(head?.id)
                        )}
                        checked={selectedOptions.find(
                          (d) => String(d?.id) === String(head?.id)
                        )}
                        onClick={() => handleSelect(head)}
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

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 0 10px 0"}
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
              {translate('Apply')}
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
