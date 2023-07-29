import { Box, Divider, IconButton, Typography } from "@mui/material";
import React, { useState } from "react";
import Source from "./SourceRule";
import eyeGreenSvg from "../../../../../../../../../../assets/images/eyeGreen.svg";
import eyeBlackSvg from "../../../../../../../../../../assets/images/eyeBlack.svg";
import dustbinRoundedSvg from "../../../../../../../../../../assets/images/dusbinRounded.svg";
import closedSvg from "../../../../../../../../../../assets/images/closeRed.svg";
import tickRoundedSvg from "../../../../../../../../../../assets/images/tickRed.svg";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";

function Rule({
  handleReset,
  mode, setMode,
  enableTab, setEnableTab,

}) {
  const dispatch = useDispatch()
  const { newRule, ruleList, selectedRuleList } = useSelector(state => state.workplanReducer)
  const handleAddRule = () => {
    dispatch(setWorkplanAllFilter({
      newRule: {
        type: 'new',
        "containers": [],
        "name": "Rule " + ruleList.length + 1,
        "fleet_vehicles": [],
        "containers_groups": [],
      }
    }))
    setMode("add")
  }

  const handleViewRule = (rule) => {
    dispatch(setWorkplanAllFilter({
      newRule: {
        ...rule,
      }
    }))
    setMode("add")
  }

  const handleSelectDeselectRule = (rule) => {
    if (selectedRuleList.includes(rule?.id)) {
      dispatch(setWorkplanAllFilter({
        selectedRuleList: selectedRuleList.filter(el => el?.id !== rule?.id)
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedRuleList: [...selectedRuleList, rule]
      }))
    }

  }


  const newMode = newRule && newRule?.type === 'new'
  return (
    <div>
      <Box mt={"24px"}>
        <Typography fontSize={"15px"}>Select Rule</Typography>
      </Box>
      <Box>
        <Box
          display={"inline-flex"}
          gap={"7px"}
          alignItems={"center"}
          width={"100%"}
        >
          {newMode && (
            <Box
              m={"10px 0"}
              width={"86px"}
              sx={{ cursor: "pointer" }}
              padding={"8px 17px 8px 20px"}
              bgcolor={"#fff"}
              border={"1px solid #181C32"}
              borderRadius={"40px"}
            >
              <Typography sx={{ whiteSpace: "noWrap" }}>Rule 1 </Typography>
            </Box>
          )}
          <Box
            disabled={newMode}
            opacity={newMode ? 0.4 : 1}
            onClick={() => handleAddRule()}
            m={"10px 0"}
            width={"128px"}
            sx={{ cursor: "pointer" }}
            padding={"8px 16px 8px 22px"}
            bgcolor={"#fff"}
            border={"1px solid #7239EA"}
            borderRadius={"40px"}
          >
            <Typography sx={{ color: "#7239EA", whiteSpace: "noWrap" }}>
              {"+"} New Rule{" "}
            </Typography>
          </Box>

          <Box
            position={"relative"}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",

              flex: "1 1 auto",
            }}
          >
            <IconButton>
              <KeyboardArrowLeft fontSize="small" />
            </IconButton>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "480px",
                overflowX: "auto",
                scrollbarWidth: "thin",
                paddingRight: "76px",
                scrollbarColor: "gray lightgray",
                "&::-webkit-scrollbar": {
                  width: "20px",
                  height: "4px",
                },
                "&::-webkit-scrollbar-thumb": {
                  background: "gray",
                  borderRadius: "2px",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  background: "darkgray",
                },
              }}
            >
              <SingleRule handleViewRule={handleViewRule} handleSelectDeselectRule={handleSelectDeselectRule} selectedRuleList={selectedRuleList} title={"Rule 1"} />
              <SingleRule handleViewRule={handleViewRule} handleSelectDeselectRule={handleSelectDeselectRule} selectedRuleList={selectedRuleList} title={"Rule 2"} />
            </Box>

            <IconButton>
              <KeyboardArrowRight fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Box>
      <Divider />
      <Box>
        {(mode === "view" || newMode) && (
          <Source
            handleReset={handleReset}
            enableTab={enableTab} setEnableTab={setEnableTab}

          />
        )}
      </Box>
    </div>
  );
}

export const SingleRule = ({ title, handleViewRule, selectedRuleList, handleSelectDeselectRule }) => {
  const [deleteMode, setDeleteMode] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [selected, setSelected] = useState(false);
  return (
    <Box
      onMouseOver={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {!isHover ? (
        <Box
          m={"10px 0"}
          sx={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: "2.5rem",
            transition: "all .5s",
          }}
          padding={"8px 17px 8px 20px"}
          bgcolor={"#fff"}
          border={selected ? "1px solid #41C76D" : "1px solid #181C32"}
          borderRadius={"40px"}
          onClick={() => {
            // handleViewRule()
            setSelected((prev) => !prev)
          }}
        >
          <Typography
            color={selected ? "#41C76D" : "#181C32"}
            sx={{ whiteSpace: "noWrap" }}
          >
            {title}
          </Typography>
          <img src={selected ? eyeGreenSvg : eyeBlackSvg} alt="eye" />
        </Box>
      ) : !deleteMode ? (
        <Box
          m={"10px 0"}
          sx={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: "2.5rem",
            transition: "all .5s",
          }}
          padding={"8px 17px 8px 20px"}
          bgcolor={"#fff"}
          border={"1px solid #181C32"}
          borderRadius={"40px"}
        >
          <Typography color="#181C32" sx={{ whiteSpace: "noWrap" }}>
            {title}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "nowrap",
            }}
          >
            <img
              onClick={() => setDeleteMode((prev) => !prev)}
              src={dustbinRoundedSvg}
              alt="dustbin"
            />
            <img src={eyeBlackSvg} alt="eye" />
          </Box>
        </Box>
      ) : (
        <Box
          m={"10px 0"}
          sx={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: "2.5rem",
            transition: "all .5s",
          }}
          padding={"8px 17px 8px 20px"}
          bgcolor={"#fff"}
          border={"1px solid #EF0C1A"}
          borderRadius={"40px"}
        >
          <Typography color="#EF0C1A" sx={{ whiteSpace: "noWrap" }}>
            Delete {title}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "nowrap",
            }}
          >
            <img
              onClick={() => setDeleteMode((prev) => !prev)}
              src={tickRoundedSvg}
              alt="dustbin"
            />
            <img
              onClick={() => setDeleteMode((prev) => !prev)}
              src={closedSvg}
              alt="eye"
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Rule;
