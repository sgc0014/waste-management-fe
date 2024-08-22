import React, { useEffect, useRef } from "react";
import { Form } from "react-bootstrap";
import styles from "./CustomMultiSelect.module.css";
import closeIcon from "../../assets/images/close.svg";
import { useState } from "react";
import checkMarkSvg from "../../assets/images/checkmark.svg";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { Box, Tooltip } from "@mui/material";
import { useTranslation } from "react-i18next";
import playlist from "../../assets/images/playlist.svg";


function useOutsideAlerter(ref, setState) {
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (ref?.current && !ref?.current?.contains(event.target)) {
        setState(false);
      }
    }
    document?.addEventListener("mousedown", handleClickOutside);
    return () => {
      document?.removeEventListener("mousedown", handleClickOutside);
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

const CustomMultiSelect = ({
  dontShowSelected = false,
  onlyShowSelected = false,
  options = [],
  selectedValues = [],
  onSelect = () => {},
  onRemove = () => {},
  placeholder,
  displayValue,
  label,
  disabled,
  singleSelect = false,
  hideSelect = false,
  mode = null,
  onIt = false,
  isAssignContainer = false,
  isUserPage = false,
  onSearch = null,
  isContainerName = false,
}) => {
  const {t:translate} = useTranslation()

  const [openSelectMenu, setOpenSelectMenu] = useState(false);
  const [openSelectMenu1, setOpenSelectMenu1] = useState(false);
  const [searchString, setSearchString] = useState("");
  const [searchString1, setSearchString1] = useState("");
  const menuRef = useRef(null);
  const menuRef1 = useRef(null);

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  useOutsideAlerter(menuRef, setOpenSelectMenu, openSelectMenu);
  useOutsideAlerter(menuRef1, setOpenSelectMenu1, openSelectMenu1);
  console.log("singleSelect", singleSelect);
  const hanldeSelect = (option) => {
    let newSelectedValues = [...selectedValues];
    if (singleSelect) {
      onSelect([option]);
      return;
    }
    if (!newSelectedValues?.includes(option)) {
      newSelectedValues?.push(option);
      onSelect(newSelectedValues);
    }
  };

  const hanldeRemove = (option) => {
    let newSelectedValues = [...selectedValues];
    console.log("index", option, newSelectedValues);

    let index = newSelectedValues?.findIndex((x) => x.id === option.id);
    if (index > -1) {
      newSelectedValues?.splice(index, 1);
      onRemove(newSelectedValues);
    }
  };
  const selectedFinal = onIt
    ? selectedValues &&
      selectedValues?.length > 0 &&
      selectedValues.slice(0, onIt ? 1 : -1)
    : selectedValues && selectedValues?.length > 0 && selectedValues;

  const turnicateName = (name) => {
    return name.length > 6 ? `${name.slice(0, 6)}...` : name;
  };

  return (
    <div className={styles.custom_select_box}>
      {/* <Form.Label>{label}</Form.Label> */}
      {dontShowSelected === false && (
        <div
          style={
            onlyShowSelected
              ? {
                  opacity: hideSelect ? 0 : 1,
                  minHeight: 200,
                  padding: "5px",
                  background: "#fff",
                  border: "1px solid #E9E9ED",
                }
              : { opacity: hideSelect ? 0 : 1,
              position:'absolute',
              zIndex:111,
              bottom:'-2px'
              }
          }
          className={`${styles.selected_item_list} ${
            onIt && !isUserPage && styles.onit
          } ${onIt && isUserPage && styles.isUserPage}`}
        >
          {console.log("selectedValues", selectedValues)}
          {selectedFinal &&
            selectedFinal?.length > 0 &&
            selectedFinal.map((value, key) => {
              if (value?.hasOwnProperty(displayValue))
                return (
                  <span key={key}>
                    <>
                      <Tooltip
                        PopperProps={{ style: { zIndex: 9999999 } }}
                        title={value[displayValue]}
                      >
                        <span style={{ background: "transparent" }}>
                          {turnicateName(value[displayValue])}{" "}
                        </span>
                      </Tooltip>
                      <span className={styles.close_selected_item}>
                        <img
                          onClick={() => hanldeRemove(value)}
                          src={closeIcon}
                          alt="close"
                        />{" "}
                      </span>
                      {selectedValues?.length > 1 && (
                        <span
                          style={{ cursor: "pointer" }}
                          onClick={handleClick}
                        >
                          {onIt && "..."}{" "}
                        </span>
                      )}
                      <Popover
                        id={id}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                        style={{ zIndex: "9999999" }}
                      >
                        <Box sx={{ p: 2 }}>
                          {selectedValues &&
                            selectedValues?.length > 0 &&
                            selectedValues?.map((value, key) => {
                              if (value?.hasOwnProperty(displayValue))
                                return (
                                  <Typography
                                    key={key}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      marginBottom: "5px",
                                    }}
                                  >
                                    {value[displayValue]}{" "}
                                    <span
                                      className={styles.close_selected_item}
                                    >
                                      <img
                                        onClick={() => hanldeRemove(value)}
                                        src={closeIcon}
                                        alt="close"
                                        style={{
                                          width: "1rem",
                                          cursor: "pointer",
                                        }}
                                      />{" "}
                                    </span>
                                  </Typography>
                                );
                            })}
                        </Box>
                      </Popover>
                    </>
                  </span>
                );
            })}
        </div>
      )}
      {onlyShowSelected === false && hideSelect === false && (
        <Form.Control
          className={styles.custom_select_input}
          style={
            dontShowSelected
              ? { background: "#fff", border: "1px solid #E9E9ED" }
              : mode === "light"
              ? {}
              : {
                  border: "1px solid #E9E9ED",
                  height: "44px",
                  color: "#B5B5C3",
                }
          }
          type="text"
          placeholder={placeholder || translate("Select")}
          value={searchString}
          disabled={disabled}
          onChange={(e) => setSearchString(e.target.value)}
          onClick={() => setOpenSelectMenu(true)}
          
        />
      )}
     {isAssignContainer && <div className={styles.select_icon}><img src={playlist} alt={'ply'}/></div>}
      {openSelectMenu && (
        <>
          <div className={styles.custom_select_items_box} ref={menuRef}>
            <div className={styles.custom_select_list}>
              {console.log("selectedValues", selectedValues)}
              {options &&
                options?.length > 0 &&
                options?.map((option, index) => {
                  if (
                    option?.hasOwnProperty(displayValue) &&
                    (isAssignContainer
                      ? option?.[displayValue]
                          ?.toLowerCase()
                          .includes(searchString?.toLocaleLowerCase()) ||
                        option?.container_name
                          ?.toLowerCase()
                          .includes(searchString?.toLocaleLowerCase())
                      : option?.[displayValue]
                          ?.toLowerCase()
                          .includes(searchString?.toLocaleLowerCase())) &&
                    Array?.isArray(selectedValues) &&
                    (!isAssignContainer
                      ? !selectedValues?.some((x) => x?.id === option?.id)
                      : true)
                  ) {
                    return (
                      <span
                        key={index}
                        className={selectedValues.find((el) => el?.id === option?.id) ?styles.active:''}
                        onClick={() => {
                          if (isAssignContainer) {
                            if (
                              selectedValues.find((el) => el?.id === option?.id)
                            ) {
                              hanldeRemove(option);
                              return;
                            }
                          }
                          hanldeSelect(option);
                        }}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        {isAssignContainer ? (
                          <span style={{ background: "transparent" }}>
                            {option[displayValue]}{" "}
                            
                          </span>
                        ) : (
                          <span style={{ background: "transparent" }}>
                            {option[displayValue]} {``}
                          </span>
                        )}
                        {isAssignContainer &&
                        selectedValues
                          ?.map((el) => el?.id)
                          ?.includes(option?.id) ? (
                          <img src={checkMarkSvg} alt="checkmark" />
                        ) : (
                          ""
                        )}
                      </span>
                    );
                  } else return null;
                })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CustomMultiSelect;
