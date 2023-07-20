import { Add, Done, Remove } from "@mui/icons-material";
import {
  Box,
  IconButton,
  styled,
  Typography as MuiTypography,
  Grid,
} from "@mui/material";
import React from "react";
import CustomSlider from "../Threshold/CustomSlider";

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
  whiteSpace: "nowrap",
}));
function SliderItem({
  customMinValue,
  customMaxValue,
  data,
  active = false,
  handleAdd,
  handleRemove,
  hideMin = false,
  hideMax = false,
}) {
  return (
    <div>
      <Box
        width={"100%"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        p={"16px 0"}
        borderBottom={"1px solid #E2E2E2"}
        key={data?.name}
      >
        <Grid container alignItems={"center"}>
          <Grid item xs={4}>
            <Typography3 active={active}>
              {data?.name}
              {active && (
                <Done
                  fontSize="small"
                  style={{ color: "#41C76D", marginLeft: "9px" }}
                />
              )}
            </Typography3>
          </Grid>
          <Grid item xs={2}>
            <Box
              justifyContent={"center"}
              width={"100%"}
              display={"flex"}
              gap={"4px"}
              alignItems={"center"}
            >
              <IconButton
                disabled={active}
                onClick={() => {
                  handleAdd(data);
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
                disabled={!active}
                onClick={() => {
                  handleRemove(data);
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
          </Grid>
          <Grid item xs={6}>
            <CustomSlider
              width={"280px"}
              customMinValue={customMinValue}
              customMaxValue={customMaxValue}
              hideMin={hideMin}
              hideMax={hideMax}
            />
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

export default SliderItem;
