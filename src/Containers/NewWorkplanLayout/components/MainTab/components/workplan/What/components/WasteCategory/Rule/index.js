import { Box, Divider, IconButton, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import Source from "./SourceRule";
import eyeGreenSvg from "../../../../../../../../../../assets/images/eyeGreen.svg";
import eyeBlackSvg from "../../../../../../../../../../assets/images/eyeBlack.svg";
import dustbinRoundedSvg from "../../../../../../../../../../assets/images/dusbinRounded.svg";
import closedSvg from "../../../../../../../../../../assets/images/closeRed.svg";
import tickRoundedSvg from "../../../../../../../../../../assets/images/tickRed.svg";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  deleteWorkplanRuleDelete,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import CollapseList from "./RuleCollapseList";
import { BiChevronsDown } from "react-icons/bi";
import { OuterCollapseList } from "./OuterCollapseList";
import { getRegionList } from "@/Redux/Action/regionAction";

function Rule({ handleReset, mode, setMode, enableTab, setEnableTab }) {
  const dispatch = useDispatch();
  const [currentTab, setCurrentTab] = useState("");
  const ruleRef = useRef(null);
  const {
    newRule,
    ruleList,
    selectedRuleList,
    vehicleListing,
    containerGroupOptions,
    containerOptions,
    containergroupResponse,
  } = useSelector((state) => state.workplanReducer);
  const { allRegion,
  } = useSelector((state) => state.regionReducer);
  const { allSite,
  } = useSelector((state) => state.siteReducer);

  const { containers, containerSiteOptions } = useSelector(
    (state) => state.filterReducer
  );

  const {
    containers: newRuleContainers,
    regular_bin_vehicles,
    container_groups,
    container_sites,
    larger_container_vehicles,
    container_regions

  } = newRule;
  console.log("rrrr", ruleList);

  useEffect(() => {
    dispatch(getRegionList(1, 99999));

  }, [])


  const handleAddVechile = (vechile, type) => {
    console.log("ttype", type, vechile);
    if (type === "container") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: [...newRuleContainers, vechile],
            // regular_bin_vehicles: [],
          },
        })
      );
    } else if (type === "containerGroup") {
      // let finalGroupId = [...container_groups, vechile?.value];

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   const groupContainers = data?.containers ?? [];

      //   selectedContainers = [...selectedContainers, ...groupContainers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: [...container_groups, vechile],
            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          },
        })
      );
    } else if (type === "containerRegion") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: [...container_regions, vechile],
          },
        })
      );

    } else if (type === "containerSite") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: [...container_sites, vechile],
          },
        })
      );
    } else if (type === "regular") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile],
            // containers: [],
          },
        })
      );
    }
    else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile],
            // containers: [],
          },
        })
      );
    }
  };
  const handleRemoveVechile = (vechile, type) => {
    console.log("tttype", type, newRule, vechile);
    if (type === "container") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: newRuleContainers?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
            // regular_bin_vehicles: [],
          },
        })
      );
    } else if (type === "containerGroup") {
      // let finalGroupId = containerGroup.filter((el) => el !== vechile?.value);

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   selectedContainers = [...selectedContainers, ...data?.containers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: container_groups?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),

            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          },
        })
      );
    } else if (type === "containerRegion") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: container_regions?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
          }
        })
      );


    } else if (type === "containerSite") {
      dispatch(
        setWorkplanAllFilter({

          newRule: {
            ...newRule,
            container_sites: container_sites?.filter((el) => el !== vechile),
          }

        })
      );
      console.log(
        "tttype",
        container_sites?.filter((el) => el !== vechile)
      );
    } else if (type === "regular") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: regular_bin_vehicles?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
            // containers: [],
          },
        })
      );
    }
    else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile],
            // containers: [],
          },
        })
      );
    }


  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };
  const handleSelectAll = (type) => { };



  console.log(
    "containerOptions",
    containerOptions,
    newRuleContainers,

    containerGroupOptions,
    container_sites,
    newRule

  );
  console.log("newrr", newRule);
  return (
    <div>
      <Box className={"test"} height={"300px"}>
        <Box></Box>

        <OuterCollapseList
          thisTab={"sensor-container"}
          title={"Sensor Based Containers"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          <CollapseList
            selectedData={newRuleContainers}
            handleAddData={(label, data) => {
              handleAddVechile(data, "container");
            }}
            handleRemoveData={(label, data) => {
              handleRemoveVechile(data, "container");
            }}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Containers"}
            handleSetTab={handleSetTab}
            data={containerOptions}
            handleAddParentData={() => {
              handleSetTab("containers");
            }}
            parentSelected={newRuleContainers?.length !== 0}
            activeTab={"containers"}
            handleSelectAll={() => handleSelectAll("container")}
          />
          <CollapseList
            selectedData={container_groups}
            handleAddData={(label, data) =>
              handleAddVechile(data, "containerGroup")
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, "containerGroup")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={translate("Containers Group")}
            handleSetTab={handleSetTab}
            data={containerGroupOptions}
            handleAddParentData={() => {
              handleSetTab("containerGroup");
            }}
            parentSelected={container_groups?.length !== 0}
            activeTab={"containerGroup"}
          />
          <CollapseList
            selectedData={container_regions}
            handleAddData={(label, data) =>
              handleAddVechile(data, "containerRegion")
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, "containerRegion")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={translate("Containers Region")}
            handleSetTab={handleSetTab}
            data={allRegion?.results ? allRegion?.results.map(el => ({ name: el?.name, value: el?.id })) : []}
            handleAddParentData={() => {
              handleSetTab("containerRegion");
            }}
            parentSelected={container_regions?.length !== 0}
            activeTab={"containerRegion"}
          />
          <CollapseList
            selectedData={container_sites}
            handleAddData={(label, data) =>
              handleAddVechile(data, "containerSite")
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, "containerSite")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Container Site"}
            handleSetTab={handleSetTab}
            data={allSite?.results ? allSite?.results.map(el => ({ name: el?.name, value: el?.id })) : []}
            handleAddParentData={() => {
              handleSetTab("containerSite");
            }}
            parentSelected={container_sites?.length !== 0}
            activeTab={"containerSite"}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={"regular-bins"}
          title={"Regular Bins"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          <CollapseList
            selectedData={regular_bin_vehicles}
            handleAddData={(el) => handleAddVechile(el, "regular")}
            handleRemoveData={(el) => handleRemoveVechile(el, "regular")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={vehicleListing?.map((el) => el?.id)}
            handleAddParentData={() => {
              handleSetTab("regular");
            }}
            parentSelected={regular_bin_vehicles?.length !== 0}
            activeTab={"regular"}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={"large-containers"}
          title={"Large Containers"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          <CollapseList
            selectedData={larger_container_vehicles}
            handleAddData={(el) => handleAddVechile(el, "large")}
            handleRemoveData={(el) => handleRemoveVechile(el, "large")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={vehicleListing?.map((el) => el?.id)}
            handleAddParentData={() => {
              handleSetTab("large");
            }}
            parentSelected={larger_container_vehicles?.length !== 0}
            activeTab={"large"}
          />
        </OuterCollapseList>
      </Box>
    </div>
  );
}

export default Rule;
