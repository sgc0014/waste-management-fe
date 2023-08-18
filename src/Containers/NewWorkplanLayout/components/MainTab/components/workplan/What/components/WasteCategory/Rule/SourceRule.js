// import { styled, Typography as MuiTypography } from "@mui/material";
// import { Box } from "@mui/system";
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import { setWorkplanAllFilter } from "../../../../../../../../../../Redux/Action/workplanAction";
// import CollapseList from "./RuleCollapseList";
// import ResetButton from "../../../../../ResetButton";
// import { translate } from "@/helpers/common";
// const Typography1 = styled(MuiTypography, {
//   shouldForwardProp: (prop) => prop !== "active",
// })(({ theme, active }) => ({
//   fontSize: "15px",
//   fontWeight: 400,
//   lineHeight: "18px",
// }));

// const Typography3 = styled(MuiTypography, {
//   shouldForwardProp: (prop) => prop !== "active",
// })(({ theme, active }) => ({
//   fontSize: "16px",
//   fontWeight: 500,  lineHeight: "18.72px",
//   color: active ? theme.palette.success.main : "black",
// }));
// const SourceComponent = ({ handleReset, enableTab, setEnableTab }) => {
//   const dispatch = useDispatch();
//   const {
//     selectedContainers,
//     multiType,
//     vechiles,
//     vehicleListing,
//     selectedVechile,
//     containerGroup,
//     containerGroupOptions,
//     containergroupResponse,
//     newRule,
//     ruleList,
//   } = useSelector((state) => state.workplanReducer);
//   const {
//     containers: newRuleContainers,
//     fleet_vehicles,
//     containers_groups,
//   } = newRule;

//   const { containers } = useSelector((state) => state.filterReducer);

//   const [mainTab, setMainTab] = useState(null);

//   const handleAddVechile = (vechile, type) => {
//     if (type === "container") {
//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             containers: [...newRuleContainers, vechile],
//             // fleet_vehicles: [],
//           },
//         })
//       );
//     } else if (type === "containerGroup") {
//       let finalGroupId = [...containerGroup, vechile?.value];

//       const selectedContainerGroup = containergroupResponse.filter((el) =>
//         finalGroupId.includes(el?.id)
//       );

//       let selectedContainers = [];

//       selectedContainerGroup.forEach((data) => {
//         const groupContainers = data?.containers ?? [];

//         selectedContainers = [...selectedContainers, ...groupContainers];
//       });

//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             containers_groups: finalGroupId,
//             // containers: selectedContainers.map(
//             //   data => data?.container_id
//             // ),
//           },
//         })
//       );
//     } else {
//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             fleet_vehicles: [...fleet_vehicles, vechile],
//             // containers: [],
//           },
//         })
//       );
//     }
//   };
//   const handleRemoveVechile = (vechile, type) => {
//     if (type === "container") {
//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             containers: newRuleContainers?.filter((el) => el !== vechile),
//             // fleet_vehicles: [],
//           },
//         })
//       );
//     } else if (type === "containerGroup") {
//       let finalGroupId = containerGroup.filter((el) => el !== vechile?.value);

//       const selectedContainerGroup = containergroupResponse.filter((el) =>
//         finalGroupId.includes(el?.id)
//       );

//       let selectedContainers = [];

//       selectedContainerGroup.forEach((data) => {
//         selectedContainers = [...selectedContainers, ...data?.containers];
//       });
//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             containers_groups: finalGroupId,
//             // containers: selectedContainers.map(
//             //   data => data?.container_id
//             // ),
//           },
//         })
//       );
//     } else {
//       dispatch(
//         setWorkplanAllFilter({
//           newRule: {
//             ...newRule,
//             fleet_vehicles: selectedVechile.filter((el) => el !== vechile),
//             // containers: [],
//           },
//         })
//       );
//     }
//   };
//   const handleSetTab = (value) => {
//     setEnableTab(value);
//   };

//   const handleAddParentData = (value) => {
//     dispatch(
//       setWorkplanAllFilter({
//         multiType: [...multiType, value],
//       })
//     );
//   };
//   const handleSelectAll = (type) => {};

//   return (
//     <Box className={"test"}>
//       <CollapseList
//         selectedData={fleet_vehicles}
//         handleAddData={(el) => handleAddVechile(el, "truck")}
//         handleRemoveData={(el) => handleRemoveVechile(el, "truck")}
//         enableTab={enableTab}
//         handleReset={handleReset}
//         title={"Truck Disposal"}
//         handleSetTab={handleSetTab}
//         data={vehicleListing?.map((el) => el?.id)}
//         handleAddParentData={() => {
//           handleSetTab("truck");
//         }}
//         parentSelected={fleet_vehicles.length !== 0}
//         activeTab={"truck"}
//       />

//       <CollapseList
//         selectedData={newRuleContainers}
//         handleAddData={(el) => {
//           handleAddVechile(el, "container");
//         }}
//         handleRemoveData={(el) => {
//           handleRemoveVechile(el, "container");
//         }}
//         enableTab={enableTab}
//         handleReset={handleReset}
//         title={"Containers"}
//         handleSetTab={handleSetTab}
//         data={containers}
//         handleAddParentData={() => {
//           handleSetTab("containers");
//         }}
//         parentSelected={newRuleContainers?.length !== 0}
//         activeTab={"containers"}
//         handleSelectAll={() => handleSelectAll("container")}
//       />
//       <CollapseList
//         selectedData={containers_groups}
//         handleAddData={(label, data) =>
//           handleAddVechile(data, "containerGroup")
//         }
//         handleRemoveData={(label, data) =>
//           handleRemoveVechile(data, "containerGroup")
//         }
//         enableTab={enableTab}
//         handleReset={handleReset}
//         title={translate("Containers Group")}
//         handleSetTab={handleSetTab}
//         data={containerGroupOptions}
//         handleAddParentData={() => {
//           handleSetTab("containerGroup");
//         }}
//         parentSelected={containers_groups.length !== 0}
//         activeTab={"containerGroup"}
//       />
//       <CollapseList
//         selectedData={containers_groups}
//         handleAddData={(label, data) =>
//           handleAddVechile(data, "containerGroup")
//         }
//         handleRemoveData={(label, data) =>
//           handleRemoveVechile(data, "containerGroup")
//         }
//         enableTab={enableTab}
//         handleReset={handleReset}
//         title={"Container Site"}
//         handleSetTab={handleSetTab}
//         data={containerGroupOptions}
//         handleAddParentData={() => {
//           handleSetTab("containerGroup");
//         }}
//         parentSelected={containers_groups.length !== 0}
//         activeTab={"containerGroup"}
//       />
//     </Box>
//   );
// };

// export default SourceComponent;
