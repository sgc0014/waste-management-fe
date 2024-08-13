import {
  setWorkplanAllFilter
} from "@/Redux/Action/workplanAction";
import { Box } from "@mui/material";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { OuterCollapseList } from "./OuterCollapseList";
import CollapseList from "./RuleCollapseList";
import { useTranslation } from "react-i18next";

function Rule({ handleReset,
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  setStateDashboardType,
  setSelectedContainer,
  stateSelectedContainer,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
}) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [currentTab, setCurrentTab] = useState("");
  const [enableTab, setEnableTab] = useState(null);

  const ruleRef = useRef(null);
  const {
    newRule,
    ruleList,
    selectedRuleList,
    vehicleListing,

    selectedRegion,
    selectedSite
  } = useSelector((state) => state.workplanReducer);
  const {
    vechiles,
    containerGroupOptions,
    containerOptions,
    inputVechiles,
    input4Vechiles,
    truckWeightVechiles
  } = useSelector((state) => state.filterReducer);

  const { allContainersLimited } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const { containers, containerSiteOptions } = useSelector(
    (state) => state.filterReducer
  );

  const {
    containers: newRuleContainers,
    regular_bin_vehicles,
    container_groups,
    container_sites,
    larger_container_vehicles,
    container_regions,
  } = newRule;
  console.log("rrrr", ruleList);


  const handleAddVechile = (vechile, type) => {
    console.log("ttype", type, vechile, containerOptions);
    if (type === "container") {
      setSelectedContainer([...stateSelectedContainer, vechile?.container_id])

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
      setStateContainerGroup([...stateContainerGroup, vechile?.name])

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
      setSelectedVechile([...selectedVechile, vechile])


    } else if (type === "large") {
      setSelectedVechile([...selectedVechile, vechile])

    } else {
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
      setSelectedContainer(stateSelectedContainer.filter(el => el !== vechile?.container_id))


    } else if (type === "containerGroup") {
      setStateContainerGroup(stateContainerGroup.filter(el => el !== vechile?.name))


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
          },
        })
      );
    } else if (type === "containerSite") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: container_sites?.filter((el) => el !== vechile),
          },
        })
      );
      console.log(
        "tttype",
        container_sites?.filter((el) => el !== vechile)
      );
    } else if (type === "regular") {
      setSelectedVechile(selectedVechile.filter(el => el !== vechile))


    } else if (type === "large") {
      setSelectedVechile(selectedVechile.filter(el => el !== vechile))


    } else {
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
  const handleSelectAll = (type) => {
    console.log("containerOptions", containerOptions);
    if (type === "container") {
      if (stateSelectedContainer?.length === containerOptions?.length) {
        setSelectedContainer([])


      } else {
        setSelectedContainer(containerOptions ? containerOptions.map(el => el?.container_id) : [])


      }
    }

    if (type === "containerGroup") {
      if (stateContainerGroup?.length === containerGroupOptions?.length) {
        setStateContainerGroup([])

      } else {
        setStateContainerGroup(containerGroupOptions ? containerGroupOptions.map(el => el?.name) : [])


      }
    }
    if (type === "containerRegion") {
      if (container_regions?.length === Region?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_regions: [],
            },
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_regions: Region
                ? Region.map((el) => ({
                  name: el?.name,
                  value: el?.id,
                }))
                : [],
            },
          })
        );
      }
    }
    if (type === "containerSite") {
      if (container_sites?.length === Sites?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_sites: [],
            },
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_sites: Sites
                ? Sites.map((el) => ({
                  name: el?.name,
                  value: el?.id,
                }))
                : [],
            },
          })
        );
      }
    }
    if (type === "regular") {
      if (vechiles?.length === selectedVechile?.length) {

        setSelectedVechile([])
      } else {
        setSelectedVechile(vechiles)


      }
    }
    if (type === "large") {
      if (inputVechiles?.length === selectedVechile?.length) {

        setSelectedVechile([])
      } else {
        setSelectedVechile(inputVechiles)


      }
    }
  };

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
      <Box className={"test"} height={"300px"} overflow={'auto'}>
        <Box></Box>
        <OuterCollapseList
          thisTab={"regular-bins"}
          title={"Regular Bins"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
          type={"truck"}
          setStateDashboardType={setStateDashboardType}
        >
          <CollapseList
            selectedData={selectedVechile}
            handleAddData={(el) => handleAddVechile(el, "regular")}
            handleRemoveData={(el) => handleRemoveVechile(el, "regular")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={vechiles}
            handleAddParentData={() => {
              handleSetTab("regular");
            }}
            parentSelected={selectedVechile?.length !== 0}
            activeTab={"regular"}
            handleSelectAll={() => handleSelectAll("regular")}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={"sensor-container"}
          title={"Sensor Based Containers"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
          type={"container"}
          setStateDashboardType={setStateDashboardType}

        >
          <CollapseList
            selectedData={stateSelectedContainer}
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
            data={
              !!allContainersLimited.length
                ? allContainersLimited.map((el) => ({
                  name: el?.container_name,
                  value: el?.id,
                  container_id: el?.container_id
                }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab("containers");
            }}
            parentSelected={stateSelectedContainer?.length !== 0}
            activeTab={"containers"}
            handleSelectAll={() => handleSelectAll("container")}
          />
          {console.log('stateSelectedContainer', stateSelectedContainer)}

          <CollapseList
            selectedData={stateContainerGroup}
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
            parentSelected={stateContainerGroup?.length !== 0}
            activeTab={"containerGroup"}
            handleSelectAll={() => handleSelectAll("containerGroup")}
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
            data={

              Region
                ? Region.filter(el => !!selectedRegion.length ? selectedRegion.includes(el?.name) : true).map((el) => ({
                  name: el?.name,
                  value: el?.id,
                }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab("containerRegion");
            }}
            parentSelected={container_regions?.length !== 0}
            activeTab={"containerRegion"}
            handleSelectAll={() => handleSelectAll("containerRegion")}
          />
          {console.log('Sites', Sites)}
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
            data={

              Sites
                ? Sites.filter(el => !!selectedSite.length ? selectedSite.includes(el?.name) : true).map((el) => ({
                  name: el?.name,
                  value: el?.id,
                }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab("containerSite");
            }}
            parentSelected={container_sites?.length !== 0}
            activeTab={"containerSite"}
            handleSelectAll={() => handleSelectAll("containerSite")}
          />
        </OuterCollapseList>

        <OuterCollapseList
          thisTab={"large-containers"}
          title={"Large Containers"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
          type={"input3"}
          setStateDashboardType={setStateDashboardType}

        >
          <CollapseList
            selectedData={selectedVechile}
            handleAddData={(el) => handleAddVechile(el, "large")}
            handleRemoveData={(el) => handleRemoveVechile(el, "large")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={inputVechiles}
            handleAddParentData={() => {
              handleSetTab("large",);
            }}
            parentSelected={selectedVechile?.length !== 0}
            activeTab={"large"}
            handleSelectAll={() => handleSelectAll("large")}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={"weight-disposal"}
          title={"Weight Disposal"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
          type={"weightDisposal"}
          setStateDashboardType={setStateDashboardType}

        >
          <CollapseList
            selectedData={selectedVechile}
            handleAddData={(el) => handleAddVechile(el, "regular")}
            handleRemoveData={(el) => handleRemoveVechile(el, "regular")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={truckWeightVechiles}
            handleAddParentData={() => {
              handleSetTab("weight",);
            }}
            parentSelected={selectedVechile?.length !== 0}
            activeTab={"weight"}
            handleSelectAll={() => handleSelectAll("regular")}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={"crane-container"}
          title={"Crane Containers"}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
          type={"input4"}
          setStateDashboardType={setStateDashboardType}

        >
          <CollapseList
            selectedData={selectedVechile}
            handleAddData={(el) => handleAddVechile(el, "large")}
            handleRemoveData={(el) => handleRemoveVechile(el, "large")}
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Vehicle List"}
            handleSetTab={handleSetTab}
            data={input4Vechiles}
            handleAddParentData={() => {
              handleSetTab("large",);
            }}
            parentSelected={selectedVechile?.length !== 0}
            activeTab={"large"}
            handleSelectAll={() => handleSelectAll("large")}
          />
        </OuterCollapseList>
      </Box>
    </div>
  );
}

export default Rule;
