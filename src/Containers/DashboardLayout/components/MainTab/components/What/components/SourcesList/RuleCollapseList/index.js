import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  Button,
  IconButton,
  InputAdornment,
  Typography as MuiTypography,
  TextField,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import DoneIcon from "@mui/icons-material/Done";
import SearchIcon from "@mui/icons-material/Search";
import { translate } from "@/helpers/common";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { Data } from "@react-google-maps/api";
import { useLocation } from "react-router-dom";

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const CollapseList = ({
  handleReset,
  handleAddData,
  handleRemoveData,
  enableTab,
  activeTab,
  title,
  selectedData,
  handleSetTab,
  data,
  handleAddParentData,
  handleRemoveParentData = null,
  parentSelected,
  showSelected = false,
  disableMainTab,
  singleSelect = false,
  handleSelectAll = null,
  customValue = false,
}) => {
  const dispatch = useDispatch();
  const { custom_full_alarm } = useSelector((state) => state.workplanReducer);

  const [search, setSearch] = useState("");
  const [filtered, setfiltered] = useState([]);

  const findSelectedName = (selected) => {
    console.log("selected", selected, data);
    return selected
      .map(
        (el) =>
          data
            .find((value) => value?.name === el || value === el)
            ?.value?.toLowerCase() ??
          data
            .find((value) => value?.name === el || value === el)
            ?.toLowerCase()
      ).map(d => translate(d))
      .join(", ");
  };
  useEffect(() => {
    console.log("data====>", data);
    if (data) {
      setfiltered(
        data.filter((el) =>
          el?.hasOwnProperty("name")
            ? el?.name.toLowerCase().includes(search.toLowerCase())
            : String(el)?.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setfiltered([]);
    }
  }, [search, data, enableTab, activeTab]);

  const location = useLocation();

  return (
    <Box>
      {enableTab === activeTab ? (
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            p={"16px 0"}
            gap={"10px"}
          >
            <Button
              color="inherit"
              onClick={() => {
                handleSetTab(null);
              }}
            >
              {localStorage.getItem("language") === "he" ? (
                <ArrowForwardIos sx={{ width: "10px", height: "10px" }} />
              ) : (
                <ArrowBackIosNewIcon sx={{ width: "10px", height: "10px" }} />
              )}
              <Typography3
                sx={{ fontWeight: 400, textTransform: "capitalize" }}
              >
                {translate(title) ?? translate("Truck Disposals")}
              </Typography3>
            </Button>
            <Typography1 sx={{ fontWeight: 400 }} color={"grey1.main"}>
              ({selectedData?.length}){translate("Selected")}
            </Typography1>
            {handleSelectAll && (
              <Button onClick={() => handleSelectAll()}>
                <Typography1 sx={{ fontWeight: 400 }} color={"grey1.main"}>
                  {selectedData?.length === data?.length
                    ? translate("DeSelect All")
                    : translate("Select All")}
                </Typography1>
              </Button>
            )}

            {/* <Button variant={'outlined'} sx={{ borderRadius: '40px' }}>
              Apply
            </Button> */}
          </Box>
          <Box width={"100%"} pb={"10px"}>
            <TextField
              sx={{ maxWidth: "160px" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
                style: {
                  height: "33px",
                  borderRadius: "40px",
                },
              }}
              placeholder={translate("Search")}
            />
          </Box>
          <Box
            display={"flex"}
            flexDirection={"column"}
            overflow={"auto"}
            key={filtered.length}
            maxHeight={"228px"}
            marginBottom={"1rem"}
            pr={"15px"}
          >
            {console.log("filtered===>", filtered, selectedData)}
            {filtered.map((vechile) => {
              const final = selectedData.map((el) => el?.value ?? el);
              const selected =
                final?.includes(vechile?.value) ||
                final?.includes(vechile?.name) ||
                final?.includes(vechile) ||
                final?.includes(vechile?.id) ||
                final?.includes(vechile?.container_id);
              const label = vechile?.name ?? vechile;
              return (
                <Box
                  key={label}
                  width={"100%"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  p={"16px 0"}
                  borderBottom={"1px solid #E2E2E2"}
                  flexDirection={
                    localStorage.getItem("language") === "he" &&
                    (location.pathname.includes("dashboard") ||
                      location.pathname.includes("reports"))
                      ? "row-reverse"
                      : "row"
                  }
                >
                  <Typography3 active={selected}>
                    {vechile?.name ?? vechile?.value ?? vechile}
                    {selected && (
                      <DoneIcon
                        fontSize="small"
                        style={{ color: "#41C76D", marginLeft: "9px" }}
                      />
                    )}
                    {vechile?.value === "FULL_ALARM" && customValue && (
                      <Box
                        component={"span"}
                        display={"inline-flex"}
                        alignItems={"center"}
                        pl={"5px"}
                      >
                        <span style={{ color: "#000" }}> {"<"}</span>

                        <input
                          type={"number"}
                          style={{
                            border: "none",
                            outline: "none",
                            fontSize: "13px",
                            width: "30px",
                          }}
                          id="setInput"
                          value={
                            custom_full_alarm === 0 ? null : custom_full_alarm
                          }
                          onChange={(e) => {
                            dispatch(
                              setWorkplanAllFilter({
                                custom_full_alarm: Number(e.target.value),
                              })
                            );
                          }}
                          placeholder="set"
                        />
                      </Box>
                    )}
                  </Typography3>
                  <Box display={"flex"} gap={"4px"}>
                    <IconButton
                      disabled={selected}
                      onClick={() => {
                        handleAddData(label, vechile);
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                    <IconButton
                      disabled={!selected}
                      onClick={() => {
                        handleRemoveData(label, vechile);
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <RemoveIcon />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      ) : enableTab === null ? (
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            p={"16px 0"}
            borderBottom={"1px solid #E2E2E2"}
            flexDirection={
              localStorage.getItem("language") === "he" &&
              (location.pathname.includes("dashboard") ||
                location.pathname.includes("reports"))
                ? "row-reverse"
                : "row"
            }
          >
            <Button
              onClick={() => {
                if (handleAddParentData) {
                  handleAddParentData();
                }
              }}
            >
              <Typography3
                active={parentSelected}
                sx={{ textTransform: "capitalize" }}
              >
                {translate(title)}
                <Typography1
                  component={"span"}
                  sx={{ fontWeight: 400 }}
                  color={parentSelected ? "success.main" : "grey1.main"}
                >
                  {selectedData?.length > 0
                    ? `(${
                        showSelected
                          ? selectedData &&
                            showSelected &&
                            findSelectedName(selectedData)
                          : selectedData?.length
                      })`
                    : ""}
                </Typography1>
              </Typography3>
              
              {localStorage.getItem("language") === "he" ? (
               <ArrowBackIosNewIcon
               sx={{
                 width: "12px",
                 height: "12px",
                 marginLeft: "5px",
                 color: "black",
               }}
             />
              ) : (
                <ArrowForwardIos
                sx={{
                  width: "12px",
                  height: "12px",
                  marginLeft: "5px",
                  color: "black",
                }}
              />
              )}
                
               
              

              {parentSelected && (
                <DoneIcon
                  fontSize="small"
                  style={{ color: "#41C76D", marginLeft: "9px" }}
                />
              )}
            </Button>

            <Box display={"flex"} gap={"4px"}>
              <IconButton
                onClick={() => {
                  handleAddParentData();
                }}
                disabled={parentSelected || disableMainTab}
                sx={{
                  border: "1px solid #5E5E5E",
                  width: "32px",
                  height: "32px",
                }}
              >
                <AddIcon />
              </IconButton>
              {handleRemoveParentData && (
                <IconButton
                  onClick={() => {
                    handleRemoveParentData();
                  }}
                  disabled={!parentSelected || disableMainTab}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <RemoveIcon />
                </IconButton>
              )}
            </Box>
          </Box>
        </Box>
      ) : (
        <></>
      )}
      {/* <ResetButton handleReset={handleReset} /> */}
    </Box>
  );
};

export default CollapseList;
