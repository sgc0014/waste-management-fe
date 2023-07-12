import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import { translate } from "@/helpers/common";
import { Button, IconButton, Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";
import styles from "../../../../../layout.module.css";
import Wrapper from "../Wrapper";
import { useDispatch } from "react-redux";
import charger from "../../../../../../../assets/images/charger.svg";


const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

function Whom({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
}) {
  const anchorRef = React.useRef(null);
  const dispatch = useDispatch();


  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleShow = () => {

    setActiveTab(null);
    toggleExpand();
  };
  const handleHide = () => {

    handleReset();
    // toggleExpand()
    setActiveTab(null);
  };

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();

              setTimeout(() => {
                setActiveTab("whom");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.whatBox}

          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              flexDirection={"row"}
              gap={"5px"}
            >
              <Typography color="black">{translate("Whom")}</Typography>
              <IconButton
                onClick={handleHide}
                sx={{
                  background:
                    "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                }}
              >
                <img src={charger} alt={"charger"} />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab("whom");
            }}
            position={"relative"}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === "whom",
            })}
          >
            <Box
              display={"flex"}
              gap={"32px"}
              justifyContent="space-between"
              alignItems={"center"}
            >
              <Box>

                <Typography1 color="black">{translate("Assign")}</Typography1>

                <Typography1 color="black">
                  {translate("Driver")}, {translate("Vehicle")}
                </Typography1>
              </Box>

              <Box>
                <Button
                  sx={{
                    borderRadius: "40px",
                    background:
                      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                  }}
                  variant="contained"
                  onClick={handleShow}
                >
                  <img src={charger} alt="charger" />
                  <Typography variant={"subtitle1"} sx={{ marginLeft: "6px" }}>
                    {translate("Show")}
                  </Typography>
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>


      <Wrapper
        placement="bottom"
        transformOrigin="left-bottom"
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"whom"}
      >
        <Box
          component={Paper}
          p={"20px"}
          sx={{
            borderRadius: "30px",
            width: "753px",
            margin: "2rem auto 0 auto",


          }}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}

        >
          <StyledTabs value={value} onChange={handleChange} >
            <StyledTab whatSection={true} label={translate("Driver")} />

            <StyledTab whatSection={true} label={translate("Vehicle")} />
          </StyledTabs>
          <Box pt={"30px"} height={'53vh'} overflow={'auto'}>


          </Box>
        </Box>
      </Wrapper>

    </div>
  );
}

export default Whom;
