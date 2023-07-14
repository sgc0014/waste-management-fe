import { Box, Divider, Typography } from "@mui/material";
import React, { useState } from "react";
import Source from "../../SourceRule";
import eyeGreenSvg from "../../../../../../../../../../assets/images/eyeGreen.svg";
import eyeBlackSvg from "../../../../../../../../../../assets/images/eyeBlack.svg";
import dustbinRoundedSvg from "../../../../../../../../../../assets/images/dusbinRounded.svg";
import closedSvg from "../../../../../../../../../../assets/images/closeRed.svg";
import tickRoundedSvg from "../../../../../../../../../../assets/images/tickRed.svg";

function Rule({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
}) {
  const [mode, setMode] = useState("");
  return (
    <div>
      <Box mt={"24px"}>
        <Typography fontSize={"15px"}>Select Rule</Typography>
      </Box>
      <Box>
        <Box display={"inline-flex"} gap={"7px"} alignItems={"center"}>
          {mode === "add" && (
            <Box
              m={"10px 0"}
              width={"86px"}
              sx={{ cursor: "pointer" }}
              padding={"8px 17px 8px 20px"}
              bgcolor={"#fff"}
              border={"1px solid #181C32"}
              borderRadius={"40px"}
            >
              <Typography>Rule 1 </Typography>
            </Box>
          )}
          <Box
            disabled={mode === "add"}
            opacity={mode === "add" ? 0.4 : 1}
            onClick={() => setMode("add")}
            m={"10px 0"}
            width={"128px"}
            sx={{ cursor: "pointer" }}
            padding={"8px 16px 8px 22px"}
            bgcolor={"#fff"}
            border={"1px solid #7239EA"}
            borderRadius={"40px"}
          >
            <Typography sx={{ color: "#7239EA" }}>{"+"} New Rule </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "550px",
              overflowX: "auto",
              scrollbarWidth: "thin",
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
            {true && (
              <Box
                m={"10px 0"}
                sx={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "nowrap",
                  gap: "2.5rem",
                }}
                padding={"8px 17px 8px 20px"}
                bgcolor={"#fff"}
                border={"1px solid #41C76D"}
                borderRadius={"40px"}
              >
                <Typography color="#41C76D" sx={{ whiteSpace: "noWrap" }}>
                  Rule 1{" "}
                </Typography>
                <img src={eyeGreenSvg} alt="eye" />
              </Box>
            )}
            {true && (
              <Box
                m={"10px 0"}
                sx={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "nowrap",
                  gap: "2.5rem",
                }}
                padding={"8px 17px 8px 20px"}
                bgcolor={"#fff"}
                border={"1px solid #181C32"}
                borderRadius={"40px"}
              >
                <Typography color="#181C32" sx={{ whiteSpace: "noWrap" }}>
                  Rule 1{" "}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "nowrap",
                  }}
                >
                  <img src={dustbinRoundedSvg} alt="dustbin" />
                  <img src={eyeBlackSvg} alt="eye" />
                </Box>
              </Box>
            )}
            {true && (
              <Box
                m={"10px 0"}
                sx={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "nowrap",
                  gap: "2.5rem",
                }}
                padding={"8px 17px 8px 20px"}
                bgcolor={"#fff"}
                border={"1px solid #EF0C1A"}
                borderRadius={"40px"}
              >
                <Typography color="#EF0C1A" sx={{ whiteSpace: "noWrap" }}>
                  Delete Rule 1{" "}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "nowrap",
                  }}
                >
                  <img src={tickRoundedSvg} alt="dustbin" />
                  <img src={closedSvg} alt="eye" />
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
      <Divider />
      <Box>
        {(mode === "view" || mode === "add") && (
          <Source
            handleReset={handleReset}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
          />
        )}
      </Box>
    </div>
  );
}

export default Rule;
