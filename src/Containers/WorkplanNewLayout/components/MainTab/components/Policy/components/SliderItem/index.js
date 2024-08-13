import { Add, Done, Remove } from "@mui/icons-material";
import {
  Box,
  IconButton,
  styled,
  Typography as MuiTypography,
  Grid,
} from "@mui/material";
import React, { useState } from "react";
import CustomSlider from "../Threshold/CustomSlider";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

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
  hideMin = true,
  hideMax = false,
  onValueChange,
  currentValue = null,
}) {
  const {t:translate} = useTranslation()

  const [activeText, setActiveText] = useState('num')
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
          <Grid item xs={12}>
            <Box display={'flex'} alignItems={'center'} pb={'10px'}>

            <Typography3 active={active}>
              {data?.name}
              
            </Typography3>
            <Box display={'flex'} marginLeft={'17px'} alignItems={'center'} gap={'7px'}>  
              <MuiTypography onClick={()=>setActiveText('num')} style={{cursor:'pointer', opacity: activeText === 'num' ? '1' : '0.5'}} fontSize={'11px'}>{translate('Numbers')}</MuiTypography>
              <MuiTypography onClick={()=>setActiveText('perc')} style={{cursor:'pointer', opacity: activeText === 'perc' ? '1' : '0.5'}}  fontSize={'11px'}>{translate('Percentage')}(%)</MuiTypography>
            </Box>
            </Box>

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
          <Grid
            item
            xs={5}
            sx={{
              cursor: active ? "pointer" : "not-allowed",
              pointerEvents: active ? "auto" : "none",
              position: "relative",

              "&:after": {
                content: '""',
                width: active ? "0" : "100%",
                height: "100%",
                left: "0",
                top: "0",
                backgroundColor: "#FFFFFF",
                opacity: active ? 0 : 0.7,
                position: "absolute",
              },
            }}
          >
            <CustomSlider
              currentValue={currentValue}
              width={"280px"}
              customMinValue={customMinValue}
              customMaxValue={customMaxValue}
              hideMin={hideMin}
              hideMax={hideMax}
              onValueChange={onValueChange}
            />
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

export default SliderItem;
