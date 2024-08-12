import * as React from "react";
// import Container from '@mui/material/Container';
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

import {
  FormControlLabel,
  IconButton,
  InputAdornment,
  Popover,
  TextField,
  Tooltip,
  Typography,
  styled,
} from "@mui/material";
import { StyledCheckbox } from "./StyledCheckbox";
import { Close, Search } from "@mui/icons-material";
import playList from "../assets/images/playlist.svg";
import { isArray } from "lodash";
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
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  overflow: "auto",
  "&::-webkit-scrollbar": { display: "none" },
  msOverflowStyle: "none",
  scrollbarWidth: "none",
}));

export function CustomSelect({
  options,
  handleClickOption,
  selected,
  title,
  handleClickRemove,
  limit = 2,
  singleSelect = false,
  nestedOptions = false,
  nestedValue = false,
  previewMode = false,
  singleSelectType = false,
  handleClickAddOption,
  typeSelected,
  typeOptions,
  nestedOptionsType = false,
  hideSelectAll = false,
}) {
  console.log("previewMode", title, previewMode, typeOptions);
  const {t:translate} = useTranslation()

  return (
    <div style={{ width: "100%", marginTop: "10px", marginBottom: "21px" }}>
      <Box>
        <Box display={"flex"} alignItems={"center"}>
          <Typography sx={{ color: "black" }} fontSize={"14px"}>
            {translate(title) ?? translate("City")}{" "}
            <span style={{ fontSize: "12px" }}>{`(${selected ? selected?.length : "0"
              } ${translate("Selected")}`}</span>
          </Typography>
          {typeOptions && (
            <AddMoreTypes
              singleSelect={singleSelectType}
              plain={true}
              nestedOptions={nestedOptionsType}
              options={typeOptions}
              selected={typeSelected}
              handleClickOption={handleClickAddOption}
              previewMode={previewMode}
              hideSelectAll={hideSelectAll}
            />
          )}
        </Box>

        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          sx={{
            border: (theme) => `1px solid ${theme.palette.grey9.main}`,
            width: "100%",
          }}
          p={1}
          mb={"10px"}
          borderRadius={"7px"}
        >
          <StyledBox
            display={"flex"}
            alignItems={"center"}
            gap={"7px"}
            maxWidth={"68%"}
          >
            {selected &&
              selected?.map((head) => (
                <Box
                  minWidth={"78px"}
                  maxWidth={"78px"}
                  overflow={"hidden"}
                  textOverflow={"ellipsis"}
                  display={"inline-flex"}
                  alignItems={"center"}
                  gap={"20px"}
                  sx={{
                    background: (theme) => theme.palette.grey10.main,
                    padding: "3px 10px",
                  }}
                >
                  <Tooltip title={head?.name ?? translate(head)}>
                    <Box>
                      <Typography
                        fontSize={"small"}
                        sx={{ color: (theme) => theme.palette.grey4.main }}
                      >
                        {head?.name?.slice(0, 4) ?? translate(head)?.slice(0, 4)}
                        {head.length > 4 ? "..." : ""}
                      </Typography>
                    </Box>
                  </Tooltip>
                  {!previewMode && (
                    <Box>
                      <IconButton onClick={() => handleClickRemove(nestedValue ? head?.value : head)}>
                        <Close
                          sx={{
                            width: "14px",
                            height: "14px",
                            fill: (theme) => theme.palette.grey5.main,
                          }}
                        />
                      </IconButton>
                    </Box>
                  )}
                </Box>
              ))}
          </StyledBox>

          {selected && selected?.length > 2 && (
            <Box>
              <ShowMore
                previewMode={previewMode}
                selected={selected}
                handleClickRemove={handleClickRemove}
                nestedValue={nestedValue}
              />
            </Box>
          )}
          <AddMore
            nestedOptions={nestedOptions}
            nestedValue={nestedValue}
            singleSelect={singleSelect}
            options={options}
            selected={selected}
            handleClickOption={handleClickOption}
            previewMode={previewMode}
            hideSelectAll={hideSelectAll}
          />
        </Box>
      </Box>
    </div>
  );
}
const AddMore = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = false,
  nestedValue = false,
  singleSelect = false,
  previewMode = false,
  hideSelectAll
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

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
      if (nestedValue) {
        setSelectedOptions(selected ? selected.map(el => el?.value) : []);

      } else {

        setSelectedOptions(selected);
      }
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
      setSelectedOptions(
        options &&
        options.map((el) => {
          return nestedOptions ? el?.value : el;
        })
      );
    }
  };

  const [search, setSearch] = React.useState("");
  const {t:translate} = useTranslation()

  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"20px"}
        sx={{ padding: "3px 10px" }}
      >
        {previewMode ? (
          <></>
        ) : !previewMode && plain ? (
          <IconButton disableRipple onClick={handleClick}>
            <Typography color="black" fontSize={"small"}>
              {translate("Select")}
              {">"}
            </Typography>
          </IconButton>
        ) : (
          <IconButton onClick={handleClick}>
            <img src={playList} alt={"playlist"} />
          </IconButton>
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
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>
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
                    borderRadius: "40px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ?
                    el?.name ? el?.name.toLowerCase().includes(search.toLowerCase()) :
                      el?.value.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? translate(head?.name) : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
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
              {translate("Apply")}
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
const AddMoreTypes = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = false,
  singleSelect = false,
  previewMode = false,
  hideSelectAll
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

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
      setSelectedOptions(
        options &&
        options.map((el) => {
          return nestedOptions ? el?.value : el;
        })
      );
    }
  };
  const {t:translate} = useTranslation()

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
        {previewMode ? (
          <></>
        ) : !previewMode && plain ? (
          <IconButton disableRipple onClick={handleClick}>
            <Typography color="black" fontSize={"small"}>
              {translate("Select")}
              {">"}
            </Typography>
          </IconButton>
        ) : (
          <IconButton onClick={handleClick}>
            <img src={playList} alt={"playlist"} />
          </IconButton>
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
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {!hideSelectAll && <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>}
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
                    borderRadius: "40px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.value.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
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

const ShowMore = ({ selected, handleClickRemove, previewMode, nestedValue }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Box>
        <IconButton disableRipple onClick={handleClick}>
          <Typography>...</Typography>
        </IconButton>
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
            padding: "14px 19px",
            width: "186px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"134px"}
            display={"flex"}
            flexDirection={"column"}
          >
            {selected &&
              selected?.slice(3).map((head) => (
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  width={"100%"}
                  alignItems={"center"}
                  gap={"2px"}
                >
                  <Typography fontSize={"small"}>{head?.name ?? head}</Typography>
                  {!previewMode && (
                    <IconButton
                      disableRipple
                      onClick={() => {
                        handleClose();
                        handleClickRemove(nestedValue ? head?.value : head)
                      }}
                    >
                      <Close fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              ))}
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default CustomSelect;
