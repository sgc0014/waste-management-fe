import { Add, CurrencyExchange, Remove } from "@mui/icons-material";
import {
  Box,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Button,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CustomSlider from "../Threshold/CustomSlider";
import SliderItem from "../SliderItem";
import { ContainedButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import {
  setWorkplanAllFilter,
  setWorkplanFilter,
} from "@/Redux/Action/workplanAction";
import { max } from "lodash";
import { translate } from "@/helpers/common";
import { toast } from "react-toastify";
import { getAllContainersCount } from "@/API/Container/Container";

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
  whiteSpace: "nowrap",
}));
function Target({
  containerGroup,
  containerCities,
  containerZones,
  containerRegion,
  containerSite,
  containers,
}) {
  {
    console.log("containerCities", containerCities);
  }

  const dispatch = useDispatch();

  const {
    previewMode,
    target,
    selectedRuleList,
    containersCount,
    thresholdList,
  } = useSelector((state) => state.workplanReducer);
  const {
    collectedContainerNumber,
    collectedContainerPercentage,
    collectedWeight,
    workingHours,
    stateActiveTasks = [],
    total_planned,
  } = target;
  const { AuthData } = useSelector((state) => state.authReducer);

  const { allContainersLimited: allContainers, allContainersGroupLimited } =
    useSelector((state) => state.containerReducer);

  const taskList = [
    {
      name: translate("Collected Containers (num)"),
      range: collectedContainerNumber,
      id: "collectedContainerNumber",
      customMinValue: 0,
      customMaxValue: containersCount,
    },
    // {
    //   name: "Collected Containers (%)",
    //   range: collectedContainerPercentage,
    //   id: "collectedContainerPercentage",
    //   customMinValue: 0,
    //   customMaxValue: 100,
    // },
    {
      name: translate("Collected Weight(Tn)"),
      range: collectedWeight,
      id: "collection_container_weight",
      customMinValue: 0,
      customMaxValue: 30,
    },
    {
      name: translate("Working Hours (Hr)"),
      range: workingHours,
      id: "workingHours",
      customMinValue: 0,
      customMaxValue: 18,
    },
  ];

  useEffect(() => {
    getAllContainersCount({
      city: containerCities
        ? containerCities.map((el) => el?.id).join(",")
        : [],
      zone: containerZones ? containerZones.map((el) => el?.id).join(",") : [],
      site: containerSite ? containerSite.map((el) => el?.id).join(",") : [],
      region: containerRegion
        ? containerRegion.map((el) => el?.id).join(",")
        : [],
      group: containerGroup ? containerGroup.map((el) => el?.id).join(",") : [],
      container: containers ? containers.map((el) => el?.id).join(",") : [],
      customerId: AuthData?.userDetails?.customer_id ?? null,
    })
      .then((res) => {
        dispatch(
          setWorkplanAllFilter({
            containersCount: res?.data?.collected_containers,
          })
        );
        dispatch(
          setWorkplanAllFilter({
            target: {
              ...target,
              collectedContainerNumber: [res?.data?.collected_containers,res?.data?.collected_containers],
            },
          })
        );
      })
      .catch((err) => {
        dispatch(
          setWorkplanAllFilter({
            containersCount: 0,
          })
        );
        dispatch(
          setWorkplanAllFilter({
            target: {
              ...target,
              collectedContainerNumber: [0,0],
            },
          })
        );
      });
  }, [
    containerGroup,
    containerCities,
    containerZones,
    containerRegion,
    containerSite,
    containers,
  ]);

  console.log("taskList", taskList, allContainers);

  const handleValueChange = (value, field) => {
    dispatch(
      setWorkplanAllFilter({
        target: {
          ...target,
          [`${field}`]: value,
        },
      })
    );
    console.log("valuee", value, field);
  };

  return (
    <Box
      mt={"6px"}
      pb={"1rem"}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <Box mb={"30px"} mt={"15px"}>
        {taskList.map((data) => (
          <SliderItem
            key={data?.id}
            data={data}
            name={data?.id}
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
                  target: {
                    ...target,
                    stateActiveTasks: [...stateActiveTasks, data?.id],
                  },
                })
              );
            }}
            handleRemove={(data) =>
              dispatch(
                setWorkplanAllFilter({
                  target: {
                    ...target,
                    stateActiveTasks: stateActiveTasks.filter(
                      (el) => el !== data?.id
                    ),
                  },
                })
              )
            }
          />
        ))}

        <Box sx={{ margin: "1rem 0" }}>
          {taskList
            .filter((data) => stateActiveTasks.includes(data?.id))
            .map((data) => (
              <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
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
      </Box>
    </Box>
  );
}

export default Target;
