import { Box } from "@mui/system";
import { useCallback, useState } from "react";
import React from "react";

import {
  ClickAwayListener,
  Divider,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Grid,
  Button,
} from "@mui/material";
import { InputAdornment } from "@mui/material";
import TextField from "@mui/material/TextField";
import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import CollapseList from "./CollapseList";
import {
  Add,
  ContactlessOutlined,
  MoreVert,
  Remove,
} from "@mui/icons-material";
import CustomSlider from "../Threshold/CustomSlider";
import { ListItem } from "../ListItem";
import { useDrop, useDrag } from "react-dnd";
import SliderItem from "../SliderItem";
import dotsSvg from "../../../../../../../../../assets/images/dots-vertical.svg";
import closeSvg from "../../../../../../../../../assets/images/closeSvg.svg";
import checkmarkSvg from "../../../../../../../../../assets/images/checkmark.svg";
import mapMarkerSvg from "../../../../../../../../../assets/images/map-marker-path.svg";
import refreshSvg from "../../../../../../../../../assets/images/refresh.svg";
import pencilSvg from "../../../../../../../../../assets/images/pencil-outline.svg";
import deleteSvg from "../../../../../../../../../assets/images/delete-outline.svg";
import eyeOutlineSvg from "../../../../../../../../../assets/images/eye-outline.svg";
import locationSvg from "../../../../../../../../../assets/images/location-outline.svg";

import chevRightSvg from "../../../../../../../../../assets/images/chevRight.svg";
import mapMarkersSvg from "../../../../../../../../../assets/images/mapMarker.svg";
import intermediateSvg from "../../../../../../../../../assets/images/intermediate.svg";
import endPointSvg from "../../../../../../../../../assets/images/endPoint.svg";
import homeSvg from "../../../../../../../../../assets/images/home.svg";
import dragIndicatorSvg from "../../../../../../../../../assets/images/dragIndicator.svg";

import { BackButton, ContainedButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { toast } from "react-toastify";

const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
}));
const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  disableUnderline: false,
  border: "1px solid grey",
  borderRadius: "7px",
  "& label": {
    left: "unset",
    top: ".7rem",
    transformOrigin: "left",
    fontSize: ".8rem",
  },

  "& fieldset": { border: "none", outline: "none" },
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
  whiteSpace: "nowrap",
}));
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "13px",
  fontWeight: 400,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const Logic = ({
  handleReset,
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy,
  setActiveTab,
}) => {
  const { thresholdList } = useSelector((state) => state.workplanReducer);
  const [enableTab, setEnableTab] = useState(null);

  const [activeTasks, setActiveTasks] = useState([]);
  const [parentSelected, setParentSelected] = useState(["Fastest"]);

  const handleSetTab = (value) => {
    setEnableTab(value);
  };

  const handleAdd = (value) => {
    setParentSelected([...parentSelected, "Fastest"]);
  };
  const handleRemove = (value) => {
    setParentSelected((prev) => prev.filter((el) => el !== "Fastest"));
  };

  React.useEffect(() => {
    if (parentSelected?.includes("Fastest")) {
      dispatch(
        setWorkplanAllFilter({
          bestRoute: true,
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          bestRoute: false,
        })
      );
    }
  }, [parentSelected]);
  const { limitation } = useSelector((state) => state.workplanReducer);

  const { time, weight, stateActiveTasks } = limitation;
  const taskList = [
    {
      name: "Time (Hr)",
      id: "time",
      range: time,
      customMinValue: 0,
      customMaxValue: 24,
    },
    {
      name: "Truck Weight(Tn)",
      id: "weight",
      range: weight,
      customMinValue: 0,
      customMaxValue: 30,
    },
  ];
  const dispatch = useDispatch();
  const handleValueChange = (value, field) => {
    dispatch(
      setWorkplanAllFilter({
        limitation: {
          ...limitation,
          [`${field}`]: value,
        },
      })
    );
  };

  return (
    <Box height={"100%"} pr={"12px"} sx={{ position: "relative" }}>
      <Box pb={"50px"} display={"flex"} flexDirection={"column"}>
        {enableTab === null && (
          <ListItem
            handleAdd={handleAdd}
            handleRemove={handleRemove}
            label={"Fastest Route"}
            name={"Best Route"}
            value={parentSelected.includes("Fastest")}
          />
        )}
        {/* <ManagedRoute
          setEnableTab={setEnableTab}
          setParentSelected={setParentSelected}
          parentSelected={parentSelected}
          enableTab={enableTab}
          handleSetTab={handleSetTab}
        />
        <Priority
          setEnableTab={setEnableTab}
          setParentSelected={setParentSelected}
          parentSelected={parentSelected}
          enableTab={enableTab}
          handleSetTab={handleSetTab}
        />
        <CollapseList
          displaySelectedValue
          selectedData={[]}
          handleAddData={(data) => {}}
          handleRemoveData={(data) => {}}
          enableTab={enableTab}
          handleReset={handleReset}
          title={"Limitation"}
          handleSetTab={handleSetTab}
          activeTab={"Limitation"}
          handleAddParentData={() => {
            setParentSelected([...parentSelected, "Limitation"]);
          }}
          handleRemoveParentData={() => {
            setParentSelected((prev) =>
              prev.filter((el) => el !== "Limitation")
            );
          }}
          parentSelected={parentSelected.includes("Limitation")}
          showSelected={true}
          disableMainTab={true}
          customValue={true}
          noOverflow
        >
          <Box pt={"18px"}>
            {taskList.map((data) => (
              <SliderItem
                key={data?.id}
                data={data}
                customMinValue={data?.customMinValue}
                customMaxValue={data?.customMaxValue}
                active={stateActiveTasks.includes(data?.id)}
                onValueChange={(value) => {
                  handleValueChange(value, data?.id);
                }}
                currentValue={data?.range}
                handleAdd={(data) => {
                  dispatch(
                    setWorkplanAllFilter({
                      limitation: {
                        ...limitation,
                        stateActiveTasks: [...stateActiveTasks, data?.id],
                      },
                    })
                  );
                }}
                handleRemove={(data) => {
                  dispatch(
                    setWorkplanAllFilter({
                      limitation: {
                        ...limitation,
                        stateActiveTasks: stateActiveTasks?.filter(
                          (el) => el !== data?.id
                        ),
                      },
                    })
                  );
                }}
              />
            ))}
          </Box>
          <Box sx={{ margin: "1rem 0" }}>
            {taskList
              .filter((data) => stateActiveTasks.includes(data?.id))
              .map((data) => (
                <Box
                  sx={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <Typography
                    sx={{
                      color: "#B1B3C3",
                    }}
                  >
                    {data.name}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#B3B3B3",
                    }}
                  >
                    {data.range}
                  </Typography>
                </Box>
              ))}
          </Box>
        </CollapseList> */}
      </Box>
      {!enableTab && parentSelected.length !== 0 ? (
        <Box
          sx={{
            position: "absolute",
            bottom: "2.3rem",

            justifySelf: "flex-end",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "calc(100% - 1rem)",
          }}
          pt={"50px"}
        >
          <Button
            variant="text"
            size="sm"
            sx={{ color: "grey", marginRight: "auto" }}
            aria-label="Explore Bahamas Islands"
            onClick={() => setParentSelected([])}
          >
            {translate("Reset")}
          </Button>

          <ContainedButton
            setActiveTab={() => {
              if (thresholdList && !!thresholdList.length) {
                setActiveTab("whom")
                return
              }
              toast.error('Please create atleast one collection reason')
            }}
            showIcon={false}
          >
            {translate("Assign Workplan")}
          </ContainedButton>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",

            position: "absolute",
            bottom: "2.3rem",

            justifySelf: "flex-start",

            width: "calc(100% - 1rem)",
          }}
          pt={"50px"}
        >
          {enableTab ? (
            enableTab === "Limitation" ? (
              <BackButton
                onClick={() => setEnableTab(null)}
                sx={{ marginRight: "auto" }}
              >
                {translate("Back")}
              </BackButton>
            ) : (
              <></>
            )
          ) : (
            <Button
              variant="text"
              size="sm"
              sx={{ color: "grey" }}
              aria-label="Explore Bahamas Islands"
              onClick={() => setParentSelected([])}
            >
              {translate("Reset")}
            </Button>
          )}

          {/* {enableTab ? (
          <Button
            variant="text"
            size="sm"
            sx={{ color: "grey", marginRight: "auto" }}
            aria-label="Explore Bahamas Islands"
          >
            {"Reset"}
          </Button>
        ) : (
          <Button
            variant="contained"
            size="sm"
            color={"primary"}
            aria-label="Explore Bahamas Islands"
            sx={{
              marginLeft: "auto",
              fontWeight: 600,
              color: "#fff",
              backgroundColor: "#19AEFF",
            }}
          >
            {"Assign Workplan"}
          </Button>
        )} */}
        </Box>
      )}
    </Box>
  );
};

export const Priority = ({
  setEnableTab,
  enableTab,
  handleReset,
  handleSetTab,
  setParentSelected,
  parentSelected,
}) => {
  const { selectedThresholdList, thresholdList } = useSelector(
    (state) => state.workplanReducer
  );
  const [dustbins, setDustbins] = useState([
    {
      accepts: ["Box"],
      lastDroppedItem: null,
      name: "High Priority",
      color: "#E25842",
    },
    {
      accepts: ["Box"],
      lastDroppedItem: null,
      name: "Medium Priority",
      color: "#F8AA40",
    },
    {
      accepts: ["Box"],
      lastDroppedItem: null,
      name: "Moderate Priority",
      color: "#EFD500",
    },
    {
      accepts: ["Box"],
      lastDroppedItem: null,
      name: "Low Priority",
      color: "#6CBD48",
    },
  ]);

  const [boxes, setBoxes] = useState([
    { name: "Full", type: "Box" },
    { name: "Must", type: "Box" },
    { name: "Offline", type: "Box" },
    { name: "Last", type: "Box" },
  ]);

  // generate  unique thresholdtype to have only max of 4 types
  React.useEffect(() => {
    const thresholdType = thresholdList
      .filter((el) => selectedThresholdList?.includes(el?.id))
      .map((el) => ({ name: el?.threshold_type, type: "Box" }));

    const uniqueThresholdType = thresholdType?.filter(
      (el, index, thresholdType) => {
        return (
          thresholdType?.findIndex(
            (obj) => JSON.stringify(obj) === JSON.stringify(el)
          ) === index
        );
      }
    );

    setBoxes(uniqueThresholdType);
  }, [selectedThresholdList]);

  React.useEffect(() => {
    dispatch(
      setWorkplanAllFilter({
        priority: {
          ...priority,
          dustbins: dustbins?.map((d) => d.lastDroppedItem),
        },
      })
    );
  }, [dustbins]);

  const handleDrop = useCallback(
    (parentName, item) => {
      console.log(item, parentName);
      setDustbins(
        dustbins.map((data, i) => {
          if (parentName === data?.name) {
            return { ...data, lastDroppedItem: item };
          }
          if (
            data?.lastDroppedItem &&
            data?.lastDroppedItem?.name === item?.name
          ) {
            return { ...data, lastDroppedItem: null };
          }
          return { ...data };
        })
      );
    },
    [dustbins]
  );

  const { priority } = useSelector((state) => state.workplanReducer);

  const { abovePercentage, aboveTon, stateActiveTasks } = priority;

  const taskList = [
    {
      name: "Above %",
      id: "abovePercentage",
      range: abovePercentage,
      customMinValue: 0,
      customMaxValue: 70,
    },
    {
      name: "Above KG/Ton",
      id: "aboveTon",
      range: aboveTon,
      customMinValue: 0,
      customMaxValue: 600,
    },
  ];

  const dispatch = useDispatch();
  const handleValueChange = (value, field) => {
    dispatch(
      setWorkplanAllFilter({
        [`${field}`]: value,
      })
    );
  };

  return (
    <Box>
      <CollapseList
        displaySelectedValue
        selectedData={[]}
        handleAddData={(data) => { }}
        handleRemoveData={(data) => { }}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Priority"}
        handleSetTab={handleSetTab}
        activeTab={"priority"}
        handleAddParentData={() => {
          setParentSelected([...parentSelected, "priority"]);
        }}
        handleRemoveParentData={() => {
          setParentSelected((prev) => prev.filter((el) => el !== "priority"));
        }}
        parentSelected={parentSelected.includes("priority")}
        showSelected={true}
        disableMainTab={true}
        customValue={true}
        activeTasks={stateActiveTasks}
        noOverflow
      >
        <Box display={"flex"} gap={"11px"} alignItems={"center"}>
          {dustbins.map((el, i) => (
            <Droppable
              key={el?.name}
              lastDroppedItem={el?.lastDroppedItem}
              color={el?.color}
              name={el?.name}
              onDrop={(name) => {
                handleDrop(el?.name, name);
              }}
            />
          ))}
        </Box>
        {console.log(
          "dustbins.map(d => d.lastDroppedItem)",
          dustbins.map((d) => d.lastDroppedItem)
        )}
        <Box mt={"20px"} display={"flex"} gap={"11px"} alignItems={"center"}>
          {boxes
            .filter(
              (el) =>
                !dustbins
                  .map((d) => d?.lastDroppedItem?.name)
                  .includes(el?.name)
            )
            .map((el) => (
              <Draggable key={el?.name} name={el?.name} />
            ))}
        </Box>
        <Box pb={"11px"} mt={"30px"}>
          <Typography3>{translate("Container Fullness")}</Typography3>
        </Box>
        <Divider />
        {taskList.map((data) => (
          <SliderItem
            key={data?.id}
            data={data}
            customMaxValue={data?.customMaxValue}
            customMinValue={data?.customMinValue}
            active={stateActiveTasks.includes(data?.id)}
            onValueChange={(value) => {
              handleValueChange(value, data?.id);
            }}
            currentValue={data?.range}
            handleAdd={(data) => {
              dispatch(
                setWorkplanAllFilter({
                  priority: {
                    ...priority,
                    stateActiveTasks: [...stateActiveTasks, data?.id],
                  },
                })
              );
            }}
            handleRemove={(data) => {
              dispatch(
                setWorkplanAllFilter({
                  priority: {
                    ...priority,
                    stateActiveTasks: stateActiveTasks?.filter(
                      (el) => el !== data?.id
                    ),
                  },
                })
              );
            }}
          />
        ))}

        <Divider />
        <Box
          sx={{
            justifySelf: "flex-end",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          pt={"30px"}
        >
          <BackButton
            onClick={() => {
              setEnableTab(null);
            }}
          />
        </Box>
      </CollapseList>
    </Box>
  );
};

//if there is color that means it is already a dropped item in a feild
export const Draggable = ({ name, key, color = null }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "Box",
    item: { name },
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult();
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
      handlerId: monitor.getHandlerId(),
    }),
  }));
  return (
    <Box
      key={key}
      textAlign={"center"}
      display={"flex"}
      flexDirection={"column"}
    >
      <Box
        ref={drag}
        bgcolor={color ? color : undefined}
        width={color ? "150px" : "160px"}
        height={color ? "43px" : "51px"}
        border={color ? `1px solid ${color}` : "1px solid #0F91D2B2"}
        borderRadius={"10px"}
      >
        <Box display={"flex"} alignItems={"center"} height={"100%"}>
          <MoreVert size="small" sx={{ fill: color ? "#fff" : "#0F91D2" }} />
          <Typography
            fontSize={"10px"}
            sx={{
              color: color ? "#fff" : "#0F91D2",
              flex: 1,
              paddingRight: "16px",
            }}
          >
            {name}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export const Droppable = ({ name, onDrop, lastDroppedItem, color, key }) => {
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: "Box",
    drop: onDrop,
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  console.log("lastDroppedItem", lastDroppedItem);

  return (
    <Box
      key={key}
      ref={drop}
      textAlign={"center"}
      display={"flex"}
      flexDirection={"column"}
    >
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        width={"160px"}
        height={"51px"}
        border={"1px dotted #CECCDBB2"}
        borderRadius={"10px"}
      >
        {lastDroppedItem ? (
          <Draggable
            key={lastDroppedItem?.name}
            name={lastDroppedItem?.name}
            color={color}
          />
        ) : (
          ""
        )}
      </Box>
      <Typography sx={{ color: "#CECCDBB2" }}>{name}</Typography>
    </Box>
  );
};
export const ManagedRoute = ({
  enableTab,
  handleReset,
  handleSetTab,
  setParentSelected,
  parentSelected,
  setEnableTab,
}) => {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [addRoute, setAddRoute] = React.useState("list");
  const [addRouteStatus, setAddRouteStatus] = React.useState("choose");
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Box>
      <CollapseList
        displaySelectedValue
        selectedData={[]}
        handleAddData={(data) => { }}
        handleRemoveData={(data) => { }}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Managed Route"}
        handleSetTab={handleSetTab}
        activeTab={"Managed Route"}
        handleAddParentData={() => {
          setParentSelected([...parentSelected, "Managed Route"]);
        }}
        handleRemoveParentData={() => {
          setParentSelected((prev) =>
            prev.filter((el) => el !== "Managed Route")
          );
        }}
        parentSelected={parentSelected.includes("Managed Route")}
        showSelected={true}
        disableMainTab={true}
        customValue={true}
        setAddRoute={setAddRoute}
        addRoute={addRoute}
        setAddRouteStatus={setAddRouteStatus}
        noOverflow
      >
        {addRoute === "add" ? (
          addRouteStatus === "choose" ? (
            <Box style={{ height: "100%" }}>
              <Box
                sx={{
                  margin: "1rem 0",
                }}
              >
                <Box sx={{ width: "100%" }}>
                  <Typography
                    sx={{
                      color: "#7E8299",
                      fontSize: "15px",
                      fontWeight: 400,
                      lineHeight: "23.4px",
                      margin: "1rem 0",
                      textAlign: "center",
                    }}
                  >
                    {translate(
                      "Drag n Drop the address you want to move to the Route List on the right."
                    )}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <Box sx={{}}>
                    <Typography
                      sx={{
                        color: "#7239EA",
                        textDecoration: "underline",
                        fontSize: "13px",
                        lineHeight: "18px",

                        margin: "1rem 0 5px 0",
                        whiteSpace: "nowWrap",
                        cursor: "pointer",
                      }}
                      onClick={() => setAddRouteStatus("create")}
                    >
                      {"+ Add New"}
                    </Typography>
                    <Box
                      sx={{
                        border: "1px solid #E1E3EA",
                        borderRadius: "6px",
                        height: "209px",
                        width: "200px",
                        overflow: "auto",
                        padding: "12px",
                        display: "flex",
                        flexDirection: "column",
                        position: "relative",
                        gap: "10px",
                        alignItems: "flex-start",
                        "&::-webkit-scrollbar": {
                          width: "4px",
                          height: "10px",
                        },
                        "&::-webkit-scrollbar-thumb": {
                          background: "#B5B5C3",
                          borderRadius: "5px",
                        },
                      }}
                    >
                      <img
                        src={dragIndicatorSvg}
                        alt="drag Indicator"
                        style={{
                          position: "absolute",
                          top: "1rem",
                          right: "1rem",
                        }}
                      />
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Typography sx={{ color: "19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Typography sx={{ color: "19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          backgroundColor: "#D1EFFF",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Typography sx={{ color: "#19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                        <img src={checkmarkSvg} alt="checkmark" />
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Typography sx={{ color: "19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Typography sx={{ color: "19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          padding: "7px",
                          height: "27px",
                          width: "100%",
                        }}
                      >
                        <Typography sx={{ color: "19AEFF" }}>
                          Address 1
                        </Typography>{" "}
                      </Box>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      marginTop: "3rem",
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "column",
                    }}
                  >
                    <img src={mapMarkersSvg} alt="map marker" />

                    <img
                      src={chevRightSvg}
                      alt="chevright"
                      style={{ marginTop: "3rem" }}
                    />
                  </Box>
                  <Box sx={{ flexGrow: "1" }}>
                    <Typography>{translate("Route List")}</Typography>
                    <Box
                      sx={{
                        border: "1px solid #E1E3EA",
                        borderRadius: "6px",
                        height: "215px",

                        overflow: "auto",
                        padding: "15px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        alignItems: "flex-start",
                        "&::-webkit-scrollbar": {
                          width: "4px",
                          height: "10px",
                        },
                        "&::-webkit-scrollbar-thumb": {
                          background: "#B5B5C3",
                          borderRadius: "5px",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          backgroundColor: "#E9E9ED",
                          padding: "7px 1rem 7px 7px",
                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <img src={homeSvg} alt="home" />{" "}
                          <Typography>{translate("Start Point")}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <Typography sx={{}}>{translate("Address 1")}</Typography>{" "}
                          <img src={closeSvg} alt="close" />
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          backgroundColor: "#DED5F1",
                          padding: "7px 1rem 7px 7px",

                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <img src={intermediateSvg} alt="home" />{" "}
                          <Typography>{translate("Intermediate Point")}:</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <Typography sx={{}}>Address 1</Typography>{" "}
                          <img src={closeSvg} alt="close" />
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          fontSize: "13px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          backgroundColor: "#EFEAF8",
                          padding: "7px 1rem 7px 7px",

                          width: "100%",
                          borderRadius: "6px",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <img src={endPointSvg} alt="home" />{" "}
                          <Typography>{translate("End Point")}:</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: ".7rem",
                          }}
                        >
                          <Typography sx={{}}>Address 1</Typography>{" "}
                          <img src={closeSvg} alt="close" />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Divider />
              <Box
                sx={{
                  justifySelf: "flex-end",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "2rem",
                }}
              >
                <Button
                  variant="text"
                  size="sm"
                  sx={{ color: "grey", marginRight: "auto" }}
                  aria-label="Explore Bahamas Islands"
                >
                  {translate("Reset")}
                </Button>

                <ContainedButton showIcon={false}>
                  {translate("Save Managed Route")}
                </ContainedButton>
              </Box>
            </Box>
          ) : (
            <Box
              width={"100%"}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              pt={"16px"}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px",
                  alignItems: "flex-start",
                  margin: "2rem 0",
                }}
              >
                <Box
                  sx={{
                    borderRadius: "10px",
                    backgroundColor: "#EFEAF8",
                    padding: "1rem",
                  }}
                >
                  <Box sx={{ marginBottom: "1rem", position: "relative" }}>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 400,
                        lineHeight: "24px",
                      }}
                    >
                      {translate("Add New")}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 600,
                        lineHeight: "24px",
                      }}
                    >
                      {translate("Route Point")}
                    </Typography>
                    <img
                      src={closeSvg}
                      alt="close"
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        cursor: "pointer",
                      }}
                    />
                  </Box>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                  >
                    <StyledTextField
                      label="Address"
                      defaultValue="Address Here"
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="start">
                            <img src={locationSvg} alt="location" />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Typography sx={{ whiteSpace: "noWrap" }}>
                      {" "}
                      -or-{" "}
                    </Typography>
                    <StyledTextField
                      id="filled-required"
                      label="Latitude"
                      defaultValue="00.00000"
                      InputProps={{}}
                    />
                    <StyledTextField
                      id="filled-required"
                      label="Latitude"
                      defaultValue="00.00000"
                      InputProps={{}}
                      disableUnderline={false}
                      sx={{
                        border: "1px solid grey",
                        borderRadius: "7px",
                        "& label": {
                          left: "unset",
                          top: ".7rem",
                          transformOrigin: "left",
                          fontSize: ".8rem",
                        },

                        "& fieldset": { border: "none", outline: "none" },
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      marginTop: "1.5rem",
                    }}
                  >
                    <Typography
                      sx={{
                        textDecoration: "underline",
                        fontWeight: "500",
                        color: "#181C32",
                        lineHeight: "23.4px",
                        margin: "0 1.2rem",
                        fontSize: "15px",
                        cursor: "pointer",
                      }}
                    >
                      {translate("Cancel")}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: "400",
                        color: "#fff",
                        lineHeight: "22.4px",
                        fontSize: "15px",
                        backgroundColor: "#A1A5B7",
                        padding: "8px 16px 8px 22px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "40px",
                        width: "95px",
                        height: "31px",
                        cursor: "pointer",
                      }}
                    >
                      {translate("Save")}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Divider />
              <Box
                sx={{
                  margin: "2rem 0 3rem 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px",
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#7D82A3",
                    }}
                  >
                    {translate("Start Point")}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#181C32",
                    }}
                  >
                    {translate("Address or Lat/Lng")}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#7D82A3",
                    }}
                  >
                    {translate("Start Point")}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#181C32",
                    }}
                  >
                    {translate("Address or Lat/Lng")}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  justifySelf: "flex-end",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "16px",
                }}
              >
                <Button
                  variant="text"
                  size="sm"
                  sx={{ color: "grey", marginRight: "auto" }}
                  aria-label="Explore Bahamas Islands"
                >
                  {translate("Reset")}
                </Button>

                <ContainedButton showIcon={false}>
                  {translate("Save Managed Route")}
                </ContainedButton>
              </Box>
            </Box>
          )
        ) : (
          <ClickAwayListener onClickAway={handleClose}>
            <Box
              width={"100%"}
              display={"flex"}
              flexDirection={"column"}
              alignItems={"space-between"}
              p={"16px 0 "}
            >
              {/* popper */}
              <Box>
                <Popper
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  transition
                  placement="right"
                  style={{
                    zIndex: "1800",
                    marginLeft: "1rem",
                  }}
                >
                  {({ TransitionProps }) => (
                    <Fade {...TransitionProps} timeout={350}>
                      <Box
                        sx={{
                          p: 3,
                          bgcolor: "background.paper",
                          boxShadow: "0px 0px 20px 10px rgba(0, 0, 0, 0.05)",
                          borderRadius: "10px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          gap: "1.3rem",
                          width: "170px",
                        }}
                      >
                        <StyledBox>
                          {" "}
                          <img src={refreshSvg} alt="icon" />{" "}
                          <Typography>{translate("Duplicate")}</Typography>
                        </StyledBox>
                        <StyledBox>
                          {" "}
                          <img src={eyeOutlineSvg} alt="icon" />{" "}
                          <Typography>V{translate("View")}</Typography>
                        </StyledBox>
                        <StyledBox>
                          {" "}
                          <img src={pencilSvg} alt="icon" />{" "}
                          <Typography>{translate("Edit")}</Typography>
                        </StyledBox>
                        <StyledBox>
                          {" "}
                          <img src={deleteSvg} alt="icon" />{" "}
                          <Typography>{translate("Delete")}</Typography>
                        </StyledBox>
                      </Box>
                    </Fade>
                  )}
                </Popper>

                <Divider />
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  width={"100%"}
                  gap={"5px"}
                  p={"16px 0"}
                >
                  <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                    <Typography3>Managed Route 1</Typography3>￼
                    <img
                      src={dotsSvg}
                      alt="dots"
                      style={{ marginLeft: "10px" }}
                      aria-describedby={id}
                      type="button"
                      onClick={handleClick}
                    />
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={mapMarkerSvg}
                      alt="dots"
                      style={{ marginRight: "10px" }}
                    />
                    <Typography sx={{ color: "#B5B5C3", display: "flex" }}>
                      {translate("Start:")} Address 1 | {translate("End:")} Address 2
                    </Typography>
                  </Box>
                  <Box display={"flex"} gap={"4px"} alignItems={"center"}>
                    <IconButton
                      onClick={() => { }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    <IconButton
                      onClick={() => { }}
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
                <Divider />
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  width={"100%"}
                  gap={"5px"}
                  p={"16px 0"}
                >
                  <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                    <Typography3>Managed Route 1</Typography3>
                    <img
                      src={dotsSvg}
                      alt="dots"
                      style={{ marginLeft: "10px" }}
                      aria-describedby={id}
                      type="button"
                      onClick={handleClick}
                    />
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={mapMarkerSvg}
                      alt="dots"
                      style={{ marginRight: "10px" }}
                    />
                    <Typography sx={{ color: "#B5B5C3", display: "flex" }}>
                      Start: Address 1 | End: Address 2
                    </Typography>
                  </Box>
                  <Box display={"flex"} gap={"4px"} alignItems={"center"}>
                    <IconButton
                      onClick={() => { }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    <IconButton
                      onClick={() => { }}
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
                <Divider />
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  width={"100%"}
                  gap={"5px"}
                  p={"16px 0"}
                >
                  <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                    <Typography3>Managed Route 1</Typography3>
                    <img
                      src={dotsSvg}
                      alt="dots"
                      style={{ marginLeft: "10px" }}
                      aria-describedby={id}
                      type="button"
                      onClick={handleClick}
                    />
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={mapMarkerSvg}
                      alt="dots"
                      style={{ marginRight: "10px" }}
                    />
                    <Typography sx={{ color: "#B5B5C3", display: "flex" }}>
                      Start: Address 1 | End: Address 2
                    </Typography>
                  </Box>
                  <Box display={"flex"} gap={"4px"} alignItems={"center"}>
                    <IconButton
                      onClick={() => { }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    <IconButton
                      onClick={() => { }}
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
                <Divider />
              </Box>

              <Divider />
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
                width={"100%"}
                gap={"5px"}
                p={"16px 0"}
              >
                <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                  <Typography3>Managed Route 1</Typography3>
                  <img
                    src={dotsSvg}
                    alt="dots"
                    style={{ marginLeft: "10px" }}
                    aria-describedby={id}
                    type="button"
                    onClick={handleClick}
                  />
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <img
                    src={mapMarkerSvg}
                    alt="dots"
                    style={{ marginRight: "10px" }}
                  />
                  <Typography sx={{ color: "#B5B5C3", display: "flex" }}>
                    Start: Address 1 | End: Address 2
                  </Typography>
                </Box>
                <Box display={"flex"} gap={"4px"} alignItems={"center"}>
                  <IconButton
                    onClick={() => { }}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Add />
                  </IconButton>
                  <IconButton
                    onClick={() => { }}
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
              <Divider />
              <Box
                sx={{
                  justifySelf: "flex-end",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
                width={"100%"}
                pt={"66px"}
              >
                <BackButton
                  onClick={() => {
                    setEnableTab(null);
                  }}
                />
                <Button
                  variant="text"
                  size="sm"
                  sx={{ color: "grey" }}
                  aria-label="Explore Bahamas Islands"
                >
                  {translate('Reset')}
                </Button>
              </Box>
            </Box>
          </ClickAwayListener>
        )}
      </CollapseList>
    </Box>
  );
};

export default Logic;
