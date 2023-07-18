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

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
  whiteSpace: "nowrap",
}));
function Target() {
  const [activeTasks, setActiveTasks] = useState([]);

  const taskList = [
    {
      name: "Collected Containers (%)",
      range: "0-80",
      id: "Containers",
    },
    {
      name: "Collected Weight(Tn)",
      range: "0-30",
      id: "Weight",
    },
    {
      name: "Working Hours (Hr)",
      range: "0-18",
      id: "Hours",
    },
  ];
  return (
    <Box pb={"30px"}>
      {taskList.map((data) => (
        <SliderItem
          key={data?.id}
          data={data}
          active={activeTasks.includes(data?.id)}
          handleAdd={(data) => setActiveTasks((prev) => [...prev, data?.id])}
          handleRemove={(data) =>
            setActiveTasks((prev) => prev.filter((el) => el !== data?.id))
          }
        />
      ))}

      <Box sx={{ margin: "1rem 0" }}>
        {taskList.map((data) => (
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Button
          variant="text"
          size="sm"
          sx={{ color: "grey", marginRight: "auto" }}
          aria-label="Explore Bahamas Islands"
        >
          Reset
        </Button>
        <Button
          variant="contained"
          size="sm"
          color="primary"
          aria-label="Explore Bahamas Islands"
          sx={{
            marginLeft: "auto",
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "#19AEFF",
          }}
        >
          Assign Workplan
        </Button>
      </Box>
    </Box>
  );
}

export default Target;
