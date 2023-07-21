import { Add, Remove } from "@mui/icons-material";
import {
  Box,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Button,
} from "@mui/material";
import React, { useState } from "react";
import CustomSlider from "../Threshold/CustomSlider";
import SliderItem from "../SliderItem";
import { ContainedButton } from "@/Components/Buttons";
import { useSelector } from "react-redux";

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
  whiteSpace: "nowrap",
}));
function Target({ setActiveTab }) {
  const [activeTasks, setActiveTasks] = useState([]);

  const { previewMode } = useSelector((state) => state.workplanReducer);

  const taskList = [
    {
      name: "Collected Containers (num)",
      range: "0-80",
      id: "Containers-number",
      customMinValue: 0,
      customMaxValue: 80,
    },
    {
      name: "Collected Containers (%)",
      range: "0-80",
      id: "Containers",
      customMinValue: 0,
      customMaxValue: 100,
    },
    {
      name: "Collected Weight(Tn)",
      range: "0-30",
      id: "Weight",
      customMinValue: 0,
      customMaxValue: 30,
    },
    {
      name: "Working Hours (Hr)",
      range: "0-18",
      id: "Hours",
      customMinValue: 0,
      customMaxValue: 18,
    },
  ];
  return (
    <Box
      pb={"1rem"}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <Box mb={"30px"}>
        {taskList.map((data) => (
          <SliderItem
            key={data?.id}
            data={data}
            customMaxValue={data?.customMaxValue}
            customMinValue={data?.customMinValue}
            active={activeTasks.includes(data?.id)}
            handleAdd={(data) => setActiveTasks((prev) => [...prev, data?.id])}
            handleRemove={(data) =>
              setActiveTasks((prev) => prev.filter((el) => el !== data?.id))
            }
          />
        ))}

        <Box sx={{ margin: "1rem 0" }}>
          {taskList
            .filter((data) => activeTasks.includes(data?.id))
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
      <Box
        sx={{
          justifySelf: "flex-end",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        paddingBottom={"16px"}
      >
        <Button
          variant="text"
          size="sm"
          sx={{ color: "grey", marginRight: "auto" }}
          aria-label="Explore Bahamas Islands"
        >
          Reset
        </Button>
        {!previewMode && (
          <ContainedButton
            setActiveTab={() => setActiveTab("whom")}
            showIcon={false}
          >
            Assign Workplan
          </ContainedButton>
        )}
      </Box>
    </Box>
  );
}

export default Target;
