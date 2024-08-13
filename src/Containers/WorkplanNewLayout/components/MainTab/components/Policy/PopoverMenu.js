import React, { useEffect } from "react";
import {
  Button,
  FormControlLabel,
  Popover,
  TextField,
  InputAdornment,
  Typography,
  styled,
  Box,
} from "@mui/material";
import { Close, Search } from "@mui/icons-material";
import { isArray } from "lodash";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { useTranslation } from "react-i18next";

const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));

function PopoverMenu({
  viewMode,
  selectedOptions,
  driver,
  handleClickOption,
  selected,
  setSelectedOptions,
  title,
  search,
  setSearch,
  finalOptions,
  nestedOptions,
  handleSelect,
  isOpen,
setIsOpen
}) {
  const {t:translate} = useTranslation()

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
   setIsOpen(open)
  }, [open,setIsOpen])
  

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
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
      {viewMode ? (
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            {selectedOptions &&
              selectedOptions.map((head) => {
                return (
                  <>
                    <Box
                      display={"flex"}
                      width={"100%"}
                      alignItems={"center"}
                      justifyContent={"space-between"}
                      padding={"10px 12px 10px 0"}
                      key={head?.id}
                    >
                      <CheckboxLabel
                        sx={{
                          color: (theme) => theme.palette.grey.dark,
                        }}
                      >
                        {driver
                          ? String(head?.first_name) +
                            " " +
                            String(head?.last_name)
                          : head?.vehicle_name}
                      </CheckboxLabel>
                      <Close
                        fontSize="small"
                        sx={{
                          fill: (theme) => theme.palette.grey.dark,
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          let newOption = selected.filter(
                            (d) => String(d?.id) !== String(head?.id)
                          );
                          handleClickOption(newOption);

                          setSelectedOptions(newOption);
                        }}
                      />
                    </Box>
                  </>
                );
              })}
          </Box>
        </Box>
      ) : (
        <Box>
          <Box display={"flex"} flexDirection={"column"}>
            <Box padding={"5px 0 10px 0"}>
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
              {finalOptions &&
                isArray(finalOptions) &&
                finalOptions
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
      )}
    </Popover>
  );
}

export default PopoverMenu;
