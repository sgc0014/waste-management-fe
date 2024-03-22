import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import { translate } from "@/helpers/common";
import {
  Button,
  IconButton,
  InputAdornment,
  Typography as MuiTypography,
  Paper,
  TextField,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import styles from "../../../../../layout.module.css";
import Wrapper from "../Wrapper";
import { useDispatch, useSelector } from "react-redux";
import charger from "../../../../../../../assets/images/charger.svg";
import { Add, Done, Error, Remove, Search } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { CheckIsItAccessible } from "@/Helper";
import { toast } from "react-toastify";

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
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
function Whom({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  enableEdit,
  visited,
}) {
  const {
    thresholdTab,
    vechiles,
    driverList,
    selectedDriver,
    selectedVechile,
    previewMode,
    vehicleListing,
  } = useSelector((state) => state.workplanReducer);
  const {Vehicles} = useSelector(state => state.fleetReducer)
  console.log("vehicleListing", vehicleListing);
  const anchorRef = React.useRef(null);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate()

  const [value, setValue] = useState(0);
  React.useEffect(() => {
    if (enableEdit) {
      setValue(thresholdTab);
    }
  }, [enableEdit]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleShow = () => {
    navigate(`/previewWorkplan/new`)

    dispatch(
      setWorkplanAllFilter({
        previewMode: true,
      })
    );
    setActiveTab(null);
    toggleExpand();
  };
  const handleHide = () => {
    dispatch(
      setWorkplanAllFilter({
        previewMode: false,
      })
    );
    handleReset();
    // toggleExpand()
    setActiveTab(null);
  };

  const handleAddDriver = (data) => {
    console.log("driverData", data);
    dispatch(
      setWorkplanAllFilter({
        selectedDriver: [
          ...selectedDriver,
          { value: data?.id, name: `${data?.first_name} ${data?.last_name}` },
        ],
      })
    );
  };
  const handleRemoveDriver = (data) => {
    console.log("removevehicle", data, selectedVechile);
    dispatch(
      setWorkplanAllFilter({
        selectedDriver: selectedDriver.filter((el) => el?.value !== data?.id),
      })
    );
  };
  const handleAddVehicle = (data) => {
    console.log("driverData", data);
    dispatch(
      setWorkplanAllFilter({
        selectedVechile: [
          ...selectedVechile,
          { value: data?.id, name: data?.licence_plate },
        ],
      })
    );
  };
  const handleRemoveVehicle = (data) => {
    console.log("removevehicle", data, selectedVechile);
    dispatch(
      setWorkplanAllFilter({
        selectedVechile: selectedVechile.filter((el) => el?.value !== data?.id),
      })
    );
  };

  console.log("selectedd", selectedDriver, selectedVechile);

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              if (CheckIsItAccessible("add", "workplan")) {
                toggleExpand();

                setTimeout(() => {
                  visited && visited?.length > 0 && visited?.includes("whom")
                    ? setActiveTab("whom")
                    : setActiveTab("where");
                }, 200);
              } else {
                toast.error('You do not have permission to create the workplan')

              }

            }}
            position={"relative"}
            sx={{}}
            className={styles.whatBox}
          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              flexDirection={"row"}
              gap={"5px"}
            >
              <Typography color="black">{translate("Whom")}</Typography>
              <IconButton
                onClick={handleHide}
                sx={{
                  background:
                    "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                }}
              >
                <img src={charger} alt={"charger"} />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              visited && visited?.length > 0 && visited?.includes("whom")
                ? setActiveTab("whom")
                : setActiveTab("where");
            }}
            position={"relative"}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === "whom",
            })}
          >
            <Box
              display={"flex"}
              gap={"32px"}
              justifyContent="space-between"
              alignItems={"center"}
            >
              <Box>
                <Typography1 color="black">{translate("Assign")}</Typography1>

                <Typography1 color="black">
                  {translate("Driver")}, {translate("Vehicle")}
                </Typography1>
              </Box>

              <Box>
                <Button
                  sx={{
                    borderRadius: "40px",
                    background:
                      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                  }}
                  variant="contained"
                  onClick={handleShow}
                  disabled={activeTab !== "whom"}
                >
                  <img src={charger} alt="charger" />
                  <Typography variant={"subtitle1"} sx={{ marginLeft: "6px" }}>
                    {translate("Show")}
                  </Typography>
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      <Wrapper
        placement="bottom-end"
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"whom"}
      >
        <Box
          component={Paper}
          p={"20px"}
          sx={{
            borderRadius: "30px",
            width: "753px",
            direction:
            localStorage.getItem("language") === "he" ? "rtl" : "ltr",

          }}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}

        >
          {enableEdit ? (
            <StyledTabs
              whomSection={true}
              value={value}
              onChange={handleChange}
            >
              {value === 0 ? (
                <StyledTab label={translate("Driver")} />
              ) : (
                <StyledTab
                  label={translate("Vehicle")}
                  style={{ pointerEvents: "none" }}
                  sx={{
                    color: "text.primary",
                    background: "#fff",
                  }}
                />
              )}
            </StyledTabs>
          ) : (
            <StyledTabs
              whomSection={true}
              value={value}
              onChange={handleChange}
            >
              <StyledTab label={translate("Driver")} />

              <StyledTab label={translate("Vehicle")} />
            </StyledTabs>
          )}

          <Box
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"space-between"}
            pt={"10px"}
            height={"54vh"}
          >
            {value === 0 ? (
              <ListShow
                driver={true}
                data={driverList}
                selectedData={selectedDriver}
                handleAdd={handleAddDriver}
                handleRemove={handleRemoveDriver}
              />
            ) : (
              <ListShow
                driver={false}
                data={Vehicles}
                selectedData={selectedVechile}
                handleAdd={handleAddVehicle}
                handleRemove={handleRemoveVehicle}
              />
            )}

            <Box
              mt={"20px"}
              display={"flex"}
              alignItems={"center"}
              gap={"13px"}
              justifyContent={localStorage.getItem('language') === 'he' ? 'end' :"right"}
              flexDirection={localStorage.getItem('language') === 'he' ? 'row-reverse':'row'}
            >
              {!!!selectedVechile.length && !previewMode && (
                <Typography sx={{ color: "#EF0C1A" }}>
                  <span>
                    <Error color="error" />
                  </span>
                  {translate("Assign now vehicles")} {">"}
                </Typography>
              )}
              {!previewMode ? (
                value === 0 ? (
                  <Button
                    sx={{ borderRadius: "40px" }}
                    variant="contained"
                    color="info"
                    onClick={() => {
                      setValue(1);
                    }}
                  >
                <Typography>

                    {translate("Assign Vehicles")}
                    </Typography>
                  </Button>
                ) : (
                  <Button
                    sx={{ borderRadius: "40px" }}
                    variant="contained"
                    color="primary"
                    onClick={handleShow}
                    disabled={!!!selectedVechile.length}
                  >
                    {translate("Show")}
                  </Button>
                )
              ) : null}
            </Box>
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

export const ListShow = ({
  driver,
  data,
  selectedData,
  handleAdd,
  handleRemove,
}) => {
  const anchorRef = React.useRef(null);
  const dispatch = useDispatch();
  const location = useLocation();

  const [value, setValue] = useState(0);
  const [search, setSearch] = useState("");

  return (
    <Box display={"flex"} flexDirection={"column"}>
      <Box p={"10px 0"}>
        <Typography fontWeight={500}>
          {driver ? translate("Assign Driver(s)") : translate("Assign Vehicle(s)")}
        </Typography>
      </Box>

      <Box width={"100%"} pb={"10px"}>
        <TextField
          sx={{ maxWidth: "220px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: "33px",
              borderRadius: "40px",
              backgroundColor: "#FBFAFA",
            },
          }}
          placeholder={translate("Search")}
        />
      </Box>
      <Box
        display={"flex"}
        flexDirection={"column"}
        overflow={"auto"}
        maxHeight={"252px"}
      >
        {data &&
          data
            .filter((el) =>
              el?.first_name
                ? el?.first_name.toLowerCase().includes(search.toLowerCase()) ||
                el?.last_name.toLowerCase().includes(search.toLowerCase())
                : el?.licence_plate.toLowerCase().includes(search.toLowerCase())
            )
            .map((singleData) => {
              const selected = selectedData
                ?.map((el) => el?.value)
                .includes(singleData?.id);
              const label = driver
                ? `${singleData?.first_name} ${singleData?.last_name}`
                : `${singleData?.licence_plate}`;
              return (
                <Box
                  key={"123"}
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
                    {label}
                    {selected && (
                      <Done
                        fontSize="small"
                        style={{ color: "#41C76D", marginLeft: "9px" }}
                      />
                    )}
                  </Typography3>
                  <Box display={"flex"} gap={"4px"}>
                    <IconButton
                      disabled={selected}
                      onClick={() => {
                        handleAdd(singleData);
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    <IconButton
                      disabled={!selected}
                      onClick={() => {
                        handleRemove(singleData);
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Remove />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}
      </Box>
    </Box>
  );
};

export default Whom;
