import {
  Button,
  Divider,
  Typography as MuiTypography,
  Typography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import fullSvg from "../../../../../../../../../assets/images/full.svg";
import emptySvg from "../../../../../../../../../assets/images/empty.svg";
import mustSvg from "../../../../../../../../../assets/images/must.svg";
import offlineSvg from "../../../../../../../../../assets/images/offline.svg";
import sinceLastPickupSvg from '../../../../../../../../../assets/images/sinceLastPick.svg';


import { Edit } from "@mui/icons-material";
import CustomSlider from "./CustomSlider";
import Rule from "./Rule";
import { useSelector } from "react-redux";
import { thresholdType } from "@/Helper";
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
const ThresholdView = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
  setMode,
}) => {
  const [active, setActive] = useState("Full");
  const [modeRule, setModeRule] = useState("");
  const [enableTab, setEnableTab] = useState(null);

  const {
    threshold,
    newRule
  } = useSelector((state) => state.workplanReducer);
  const {
    name,
    threshold_type,
    min_threshold_value,
    max_threshold_value,
    since_last_pickup_repeat_type,
    since_last_pickup_repeat,
    rules
  } = threshold

  const getColor =
    threshold_type.includes('Full')
      ? '#FC025F'
      : threshold_type.includes('Empty')
        ? '#FFBC51'
        : threshold_type.includes('Must')
          ? '#806CF8'
          : threshold_type.includes('Offline')
            ? '#7E8299'
            : '#4784CC';

  const getIcon =
    threshold_type.includes('Full')
      ? fullSvg
      : threshold_type.includes('Empty')
        ? emptySvg
        : threshold_type.includes('Must')
          ? mustSvg
          : threshold_type.includes('Offline')
            ? offlineSvg
            : sinceLastPickupSvg;
  return (
    <Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        pr={"15px"}
      >
        <Box></Box>
        <Box>
          <Typography fontSize={"12px"}>
            Last Updated : Monday 24 May 2023, 22:00
          </Typography>
        </Box>
      </Box>

      <Box mt={"22px"}>
        <Box
          height={"58px"}
          justifyContent={"center"}
          display={"flex"}
          alignItems={"center"}
        >
          <Box display={"flex"} alignItems={"center"} gap={"10px"} ml={"25px"}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              bgcolor={getColor}
              height={"100%"}
              padding={"15px 29px"}
              borderRadius={"12px"}
              gap={'10px'}
              opacity={active === "Pickup" ? 0 : 1}
            >
              <Box width={"111px"}>
                <Typography
                  sx={{
                    color: "#fff",
                    fontWeight: "500",
                    fontSize: "13px",
                  }}
                >
                  {threshold_type}
                </Typography>
              </Box>

              <img
                style={{
                  objectFit: "cover",
                  width: "22px",
                  height: "100%",
                  opacity: active === "Pickup" ? 0 : 1,
                }}
                src={getIcon}
                alt="full"
              />
            </Box>
            <Box>
              <CustomSlider
                currentValue={[min_threshold_value, max_threshold_value]}
                onValueChange={(value) => {

                }}
                customMinValue={0}
                customMaxValue={20}
              />
            </Box>
          </Box>
        </Box>
      </Box>
      <Box p={"20px"}>
        <Box mt={"21px"}>
          <Divider />
          <Rule
            handleReset={handleReset}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
            mode={modeRule}
            setMode={setModeRule}
            enableTab={enableTab}
            setEnableTab={setEnableTab}
          />
        </Box>
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        paddingBottom={"15px"}
      >
        <Button
          onClick={() => {
            if (modeRule === "view" || modeRule === "add") {
              if (enableTab !== null) {
                setEnableTab(null);
              } else {
                setMode("list");
              }
            } else {
              setMode("list");
            }
          }}
        >
          <Typography sx={{ color: "#000" }} fontWeight={500} fontSize={"15px"}>
            {"<"} Back
          </Typography>
        </Button>
        <Button onClick={() => setMode("list")}>
          <Typography
            sx={{
              color: "#fff",
              backgroundColor: "#A1A5B7",
              padding: "8px 16px 8px 14px",
              height: "40px",
              borderRadius: "40px",
            }}
            fontSize={"15px"}
          >
           {translate("Save Rule")}
          </Typography>
        </Button>
      </Box>
    </Box>
  );
};

export const TypeButton = ({
  active,
  title,
  onClick,
  first = false,
  last = false,
  getColor,
}) => {
  return (
    <Box
      onClick={onClick}
      border={active ? `1px solid ${getColor}` : "1px solid #00000024"}
      boxShadow={active ? "0px 2px 8px 0px #00000080" : undefined}
      sx={{
        borderRadius: first
          ? "12px 0px 0px 12px"
          : last
            ? "0px 12px 12px 0px"
            : undefined,
        cursor: "pointer",
      }}
      padding={"19px 35px"}
      bgcolor={active ? getColor : undefined}
    >
      <Typography
        sx={{
          color: active ? "#fff" : "#222222B2",
          fontWeight: active ? "500" : "400",
          fontSize: active ? "13px" : "14px",
        }}
      >
        {title ?? "Full"}
      </Typography>
    </Box>
  );
};

export default ThresholdView;
