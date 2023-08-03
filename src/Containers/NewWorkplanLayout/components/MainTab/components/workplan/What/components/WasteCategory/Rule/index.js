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
          fleet_vehicles: [],
          containers_groups: [],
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
      <Box>
        <Source
          handleReset={handleReset}
          enableTab={enableTab}
          setEnableTab={setEnableTab}
        />
      </Box>
    </div>
  );
}


export default Rule;
