import {
  setWorkplanAllFilter
} from "@/Redux/Action/workplanAction";
import { Box } from "@mui/material";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { OuterCollapseList } from "./OuterCollapseList";
import CollapseList from "./RuleCollapseList";
import { useTranslation } from "react-i18next";

function Rule({ handleReset, mode, setMode, enableTab, setEnableTab }) {
  const dispatch = useDispatch();
  const [currentTab, setCurrentTab] = useState("");
  const ruleRef = useRef(null);
  const {t:translate} = useTranslation()

  const {
    newRule,
    ruleList,
    selectedRuleList,
    vehicleListing,
    containerGroupOptions,
    containerOptions,
    containergroupResponse,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.workplanReducer);

  const { allContainers } = useSelector((state) => state.containerReducer);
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

  };
  const handleRemoveVechile = (vechile, type) => {

  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };
  const handleSelectAll = (type) => {

  };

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
          {console.log('allContainers', allContainers)}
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
            data={
              !!allContainers.length
                ? allContainers.map((el) => ({
                  name: el?.container_name,
                  value: el?.id,
                }))
                : []
            }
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

      </Box>
    </div>
  );
}

export default Rule;
