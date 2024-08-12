import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  Button,
  Divider,
  IconButton,
  Typography as MuiTypography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import DoneIcon from "@mui/icons-material/Done";
import { useTranslation } from "react-i18next";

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
  enableTab,
  activeTab,
  title,
  selectedData,
  handleSetTab,
  data,
  handleAddParentData,
  handleRemoveParentData = null,
  parentSelected,
  setAddRoute,
  addRoute,
  children,
  noOverflow = false,
  setAddRouteStatus,
  activeTasks,
  addNewRoute
}) => {
  const {t:translate} = useTranslation()

  const [search, setSearch] = useState("");
  return (
    <Box>
      {enableTab === activeTab ? (
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            gap={"10px"}
          >
            <Button
              color="inherit"
              onClick={() => {
                addRoute === "add" ? setAddRoute("list") : handleSetTab(null);
              }}
            >
             {
               localStorage.getItem('language') === 'he'
               ?
              <ArrowForwardIos
              sx={{ width: "10px", height: "10px", marginRight: "7px" }}
            />
            :
             <ArrowBackIosNewIcon
                sx={{ width: "10px", height: "10px", marginRight: "7px" }}
              />}
              <Typography3
                sx={{ fontWeight: 400, textTransform: "capitalize" }}
              >
                {activeTab === "priority" ? translate("Collection Reason") : translate("Back")}
              </Typography3>
            </Button>
            {activeTab === "Managed Route" ? (
              <Box
                m={"10px 0"}
                width={"266px"}
                sx={{ cursor: "pointer" }}
                padding={"8px 16px 8px 22px"}
                bgcolor={"#FBFAFA"}
                border={"1px solid #DDDDDD"}
                borderRadius={"40px"}
                onClick={() => {
                  // setAddRoute("add");
                  // setAddRouteStatus("choose");
                  addNewRoute()
                }}
              >
                
                <MuiTypography>{'+ '} {translate("Set New Managed Route")}</MuiTypography>
              </Box>
            ) : (
              ""
            )}
          </Box>
          <Divider />
          <Box
            display={"flex"}
            flexDirection={"column"}
            overflow={noOverflow ? "unset" : "auto"}
          >
            {children}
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
          >
            <Button>
              <Typography3
                active={parentSelected}
                onClick={() => {
                  handleSetTab(activeTab);
                }}
                sx={{ textTransform: "capitalize" }}
              >
                {title}{" "}
              </Typography3>
              {
                <ArrowForwardIos
                  sx={{
                    width: "12px",
                    height: "12px",
                    marginLeft: "5px",
                    color: "black",
                  }}
                />
              }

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
                  // handleAddParentData();
                  handleSetTab(activeTab);
                }}
                disabled={parentSelected}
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
                    // handleRemoveParentData();
                    handleSetTab(activeTab);
                  }}
                  disabled={!parentSelected}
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
