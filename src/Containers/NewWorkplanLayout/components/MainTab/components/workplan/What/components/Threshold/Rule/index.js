import { Box, Divider, IconButton, Typography } from "@mui/material";
import React, { useRef, useState } from "react";
import Source from "./SourceRule";
import eyeGreenSvg from "../../../../../../../../../../assets/images/eyeGreen.svg";
import eyeBlackSvg from "../../../../../../../../../../assets/images/eyeBlack.svg";
import dustbinRoundedSvg from "../../../../../../../../../../assets/images/dusbinRounded.svg";
import closedSvg from "../../../../../../../../../../assets/images/closeRed.svg";
import tickRoundedSvg from "../../../../../../../../../../assets/images/tickRed.svg";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteWorkplanRuleDelete,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";

function Rule({ handleReset, mode, setMode, enableTab, setEnableTab }) {
  const dispatch = useDispatch();
  const ruleRef = useRef(null);
  const { newRule, ruleList, selectedRuleList } = useSelector(
    (state) => state.workplanReducer
  );

  console.log("rrrr", ruleList);
  const handleAddRule = () => {
    dispatch(
      setWorkplanAllFilter({
        newRule: {
          type: "new",
          containers: [],
          name: "Rule " + new Date().getTime().toString(),
          regular_bin_vehicles: [],
          larger_container_vehicles: [],
          container_groups: [],

          container_regions: [],

        },
      })
    );
    setMode("add");
  };

  const handleViewRule = (rule) => {
    dispatch(
      setWorkplanAllFilter({
        newRule: {
          ...rule,
        },
      })
    );
  };

  const handleSelectDeselectRule = (rule) => {
    console.log("rule9", rule);

    if (selectedRuleList.find((el) => el?.id === rule?.id)) {
      dispatch(
        setWorkplanAllFilter({
          selectedRuleList: selectedRuleList.filter(
            (el) => el?.id !== rule?.id
          ),
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectedRuleList: [...selectedRuleList, rule],
        })
      );
    }
  };

  const handleDeleteRule = (rule) => {
    console.log("delete rule", rule);
    dispatch(deleteWorkplanRuleDelete(rule));
  };
  const handleScrollLeft = () => {
    if (ruleRef.current) {
      ruleRef.current.scrollLeft -= 900;
    }
  };

  const handleScrollRight = () => {
    if (ruleRef.current) {
      ruleRef.current.scrollLeft += 900;
    }
  };

  const newMode = newRule && newRule?.type === "new";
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
              // width={"86px"}
              sx={{ cursor: "pointer" }}
              padding={"8px 17px 8px 20px"}
              bgcolor={"#fff"}
              border={"1px solid #181C32"}
              borderRadius={"40px"}
            >
              <Typography sx={{ whiteSpace: "noWrap" }}>
                {newRule?.name ?? "rule"}{" "}
              </Typography>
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
            <IconButton onClick={handleScrollLeft}>
              <KeyboardArrowLeft fontSize="small" />
            </IconButton>
            <Box
              ref={ruleRef}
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
              {console.log("selectedRuleList", selectedRuleList)}
              {ruleList &&
                ruleList.map((rule) => (
                  <SingleRule
                    key={rule?.id}
                    rule={rule}
                    handleViewRule={handleViewRule}
                    handleSelectDeselectRule={handleSelectDeselectRule}
                    selectedRuleList={selectedRuleList}
                    title={rule?.name ?? "Rule"}
                    oneDeleteRule={handleDeleteRule}
                  />
                ))}
            </Box>

            <IconButton onClick={handleScrollRight}>
              <KeyboardArrowRight fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Box>
      <Divider />
      <Box>
        {newRule && (
          <Source
            handleReset={handleReset}
            enableTab={enableTab}
            setEnableTab={setEnableTab}
          />
        )}
      </Box>
    </div>
  );
}

export const SingleRule = ({
  key,
  rule,
  title,
  handleViewRule,
  selectedRuleList,
  oneDeleteRule,
  handleSelectDeselectRule,
}) => {
  const [deleteMode, setDeleteMode] = useState(false);
  const [isHover, setIsHover] = useState(false);

  const selected = selectedRuleList.find((el) => el?.id === rule?.id);

  const handleDeleteRule = () => {
    setDeleteMode((prev) => !prev);
  };
  return (
    <Box
      key={key}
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
          onClick={(e) => {
            // handleViewRule()
            e.stopPropagation();

            console.log("rule", rule);
            handleSelectDeselectRule(rule);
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
          borderRadius={"40px"}
          border={selected ? "1px solid #41C76D" : "1px solid #181C32"}
          onClick={(e) => {
            // handleViewRule()
            e.stopPropagation();

            console.log("rule", rule);
            handleSelectDeselectRule(rule);
          }}
        >
          <Typography
            color={selected ? "#41C76D" : "#181C32"}
            sx={{ whiteSpace: "noWrap" }}
          >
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
              onClick={handleDeleteRule}
              src={dustbinRoundedSvg}
              alt="dustbin"
            />
            <img
              onClick={(e) => {
                // handleViewRule()
                e.stopPropagation();
                console.log("rule", rule);
                handleViewRule(rule);
              }}
              src={selected ? eyeGreenSvg : eyeBlackSvg}
              alt="eye"
            />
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
              onClick={() => {
                oneDeleteRule(rule);
                setDeleteMode((prev) => !prev);
              }}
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
