import * as React from "react";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import InputAdornment from "@mui/material/InputAdornment";
import { Divider, styled } from "@mui/material";
import { translate } from "@/helpers/common";
import { Close, Search } from "@mui/icons-material";
import { StyledCheckbox } from "../StyledCheckbox";

const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  background: "rgba(245, 248, 250, 1)",
  width: "100%",
  padding: "13px 8px",
}));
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

function SelectInput({
  nestedOptions = false,
  options = [],
  displayValue,
  onApply,
  selectedValues,
  placeholder,
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [search, setSearch] = React.useState("");
  const [selectedOptions, setSelectedOptions] = React.useState([]);

  React.useEffect(() => {
    setSelectedOptions(selectedValues ?? []);
  }, []);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  console.log("selectedOptions", selectedOptions);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  return (
    <div>
      <div className="input-container">
        <input
          placeholder={
            ` ${placeholder} ${
              !!selectedOptions.length ? `(${selectedOptions.length})` : ""
            }` ?? "Assign Container"
          }
          name="full_alarm"
          min="1"
          max="100"
          className="form-control"
          value={""}
          onClick={handleClick}
          onChange={(e) => {}}
        />
        <DisplaySelectedValue
          selected={selectedOptions}
          setSelectedOptions={setSelectedOptions}
          displayValue={displayValue}
          onApply={onApply}
        />
      </div>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "700px",
          },
        }}
        style={{ zIndex: 99999 }}
      >
        <Box>
          <Box display={"flex"} flexDirection={"column"}>
            <Box
              display={"flex"}
              gap={"10px"}
              alignItems={"center"}
              padding={"5px 0 10px 0"}
            >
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
                style={{ flex: 65 }}
              />
              <Box flex={35}>
                <FormControlLabel
                  sx={{}}
                  control={
                    <StyledCheckbox
                      color="primary"
                      isActive={selectedOptions.length === options.length}
                      checked={selectedOptions.length === options.length}
                      onClick={() => {
                        if (selectedOptions.length === options.length) {
                          setSelectedOptions([]);

                          return;
                        }
                        setSelectedOptions([...options]);
                      }}
                    />
                  }
                  style={{ flexDirection: "row-reverse", width: "100%" }}
                  label={
                    <CheckboxLabel>
                      <Typography
                        textTransform={"capitalize"}
                        fontSize={"small"}
                        component={"a"}
                      >
                        {selectedOptions.length === options.length
                          ? "Deselect All"
                          : "Select All"}
                      </Typography>
                    </CheckboxLabel>
                  }
                />
              </Box>
            </Box>
            <Box
              overflow={"scroll"}
              maxHeight={"157px"}
              display={"flex"}
              flexDirection={"column"}
            >
              {options &&
                options
                  .filter((el) =>
                    el[displayValue]
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((head) => {
                    let isSelected = selectedOptions.find(
                      (d) => String(d?.id) === String(head?.id)
                    );
                    return (
                      <>
                        <Box
                          display={"flex"}
                          width={"100%"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          padding={"0px 12px 0 0"}
                          key={head?.id}
                          onClick={() => {
                            if (
                              selectedOptions.find(
                                (d) => String(d?.id) === String(head?.id)
                              )
                            ) {
                              setSelectedOptions((prev) =>
                                prev.filter(
                                  (d) => String(d?.id) !== String(head?.id)
                                )
                              );

                              return;
                            }
                            setSelectedOptions([...selectedOptions, head]);
                          }}
                        >
                          <CheckboxLabel
                            sx={{
                              color: (theme) =>
                                isSelected
                                  ? theme.palette.primary.main
                                  : "black",
                            }}
                          >
                            {head[displayValue]}
                          </CheckboxLabel>
                          <StyledCheckbox
                            color="primary"
                            isActive={isSelected}
                            checked={isSelected ? true : false}
                            onChange={() => {
                              if (isSelected) {
                                setSelectedOptions((prev) =>
                                  prev.filter(
                                    (d) => String(d?.id) !== String(head?.id)
                                  )
                                );

                                return;
                              }
                              setSelectedOptions([...selectedOptions, head]);
                            }}
                          />
                        </Box>
                      </>
                    );
                  })}
            </Box>
          </Box>
          <Box>
            <Box p={"5px 0"}>
              <Divider />
            </Box>
            <Box
              display={"flex"}
              gap={"10px"}
              alignItems={"center"}
              p={"5px 19px 10px 0"}
              justifyContent={"space-between"}
              width={"100%"}
            >
              <Box flex={70}>
                <Typography
                  sx={{ color: (theme) => theme.palette.primary.main }}
                >
                  Selected: {selectedOptions.length}
                </Typography>
              </Box>
              <Button
                fullWidth
                variant={"contained"}
                color="info"
                onClick={() => {
                  handleClose();
                  onApply(selectedOptions);
                }}
                style={{ flex: 30 }}
              >
                Apply
              </Button>
            </Box>
          </Box>
        </Box>
      </Popover>
    </div>
  );
}

function DisplaySelectedValue({ selected, displayValue, setSelectedOptions ,onApply}) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <div>
      <Button aria-describedby={id} variant="text" onClick={handleClick}>
        <span className="">...</span>
      </Button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "10px 7px",
            width: "200px",
          },
        }}
        style={{ zIndex: 99999 }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            {selected &&
              selected.map((head) => {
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
                        {head[displayValue]}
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
                          setSelectedOptions(newOption);

                          onApply(newOption);
                        }}
                      />
                    </Box>
                  </>
                );
              })}
          </Box>
        </Box>
      </Popover>
    </div>
  );
}

export default React.memo(SelectInput);
