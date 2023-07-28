import { styled, Typography as MuiTypography } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setWorkplanAllFilter } from "../../../../../../../../Redux/Action/workplanAction";
import CollapseList from "../../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList";
import ResetButton from "../../../ResetButton";
import { translate } from "@/helpers/common";
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "15px",
  fontWeight: 400,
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
const SourceComponent = ({ handleReset, enableTab, setEnableTab }) => {
  const dispatch = useDispatch();
  const {
    selectedContainers,
    containers,
    multiType,
    vechiles,
    selectedVechile,
    containerGroup,
    containerGroupOptions,
    containergroupResponse,
  } = useSelector((state) => state.workplanReducer);

  const { containersData } = useSelector((state) => state.mapReducer);
  

  const [mainTab, setMainTab] = useState(null);

  const handleAddVechile = (vechile, type) => {
    if (multiType.includes("container")) {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: [...selectedContainers, vechile],
          selectedVechile: [],
          containers_quote: [...selectedContainers, vechile].length,
        })
      );
    } else if (multiType.includes("containerGroup")) {
      let finalGroupId = [...containerGroup, vechile?.value];

      const selectedContainerGroup = containergroupResponse.filter((el) =>
        finalGroupId.includes(el?.id)
      );

      let selectedContainers = [];

      selectedContainerGroup.forEach((data) => {
        selectedContainers = [...selectedContainers, ...data?.containers];
      });

      dispatch(
        setWorkplanAllFilter({
          containerGroup: finalGroupId,
          selectedContainers: selectedContainers.map(
            (data) => data?.container_id
          ),
          containers_quote: selectedContainers.map((data) => data?.container_id)
            .length,
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: [...selectedVechile, vechile],
          selectedContainers: [],
          bins_quote: selectedContainers.length,
        })
      );
    }
  };
  const handleRemoveVechile = (vechile, type) => {
    if (multiType.includes("container")) {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: selectedContainers.filter((el) => el !== vechile),
          containers_quote: selectedContainers.filter((el) => el !== vechile)
            .length,
        })
      );
    } else if (multiType.includes("containerGroup")) {
      let finalGroupId = containerGroup.filter((el) => el !== vechile?.value);

      const selectedContainerGroup = containergroupResponse.filter((el) =>
        finalGroupId.includes(el?.id)
      );

      let selectedContainers = [];

      selectedContainerGroup.forEach((data) => {
        selectedContainers = [...selectedContainers, ...data?.containers];
      });

      dispatch(
        setWorkplanAllFilter({
          containerGroup: finalGroupId,
          selectedContainers: selectedContainers.map(
            (data) => data?.container_id
          ),
          containers_quote: selectedContainers.map((data) => data?.container_id)
            .length,
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: selectedVechile.filter((el) => el !== vechile),
          bins_quote: selectedContainers.length,
        })
      );
    }
  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };

  const handleAddParentData = (value) => {
    dispatch(
      setWorkplanAllFilter({
        multiType: [...multiType, value],
      })
    );
  };
  const handleSelectAll = (type) => {
    if (
      multiType.includes("container") &&
      selectedContainers.length !== containers.length
    ) {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: containers.map((el) => el?.name ?? el),
          containers_quote: containers.length,
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: [],
          containers_quote: 0,
        })
      );
    }
  };
  return (
    <Box className={"test"}>
      <CollapseList
        selectedData={selectedContainers}
        handleAddData={(el) => handleAddVechile(el, "container")}
        handleRemoveData={(el) => handleRemoveVechile(el, "container")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Containers"}
        handleSetTab={handleSetTab}
        data={containers}
        handleAddParentData={() => {
          handleAddParentData("container");
        }}
        parentSelected={multiType.includes("container")}
        activeTab={"containers"}
        handleSelectAll={() => handleSelectAll("container")}
      />
      <CollapseList
        selectedData={containerGroup}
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
          handleAddParentData("containerGroup");
        }}
        parentSelected={multiType.includes("containerGroup")}
        activeTab={"containerGroup"}
      />
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(el) => handleAddVechile(el, "truck")}
        handleRemoveData={(el) => handleRemoveVechile(el, "truck")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Truck Disposal"}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => {
          handleAddParentData("truck");
        }}
        parentSelected={multiType.includes("truck")}
        activeTab={"truck"}
      />
    </Box>
  );
};

export default SourceComponent;
