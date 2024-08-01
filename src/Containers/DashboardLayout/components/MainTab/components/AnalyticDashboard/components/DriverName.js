import { setAllFilter } from "@/Redux/Action/filterAction";
import {
  CheckCircle,
  Close,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from "@mui/icons-material";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { styled } from "@mui/system";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
function DriverName({ search, setSearch }) {
  const sliderRef = useRef();
  const dispatch = useDispatch();

  const { selectedDriverClass, driverOptions } = useSelector(
    (state) => state.filterReducer
  );

  const [active, setActive] = useState("City");
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState(null);

  console.log("activeData", activeData);

  const scrollToLeft = () => {
    const sliderElement = sliderRef.current;

    if (sliderElement) {
      sliderElement.scrollTo({
        left: sliderElement.scrollLeft + 100,
        behavior: "smooth",
      });
    }
  };

  const scrollToRight = () => {
    const sliderElement = sliderRef.current;

    if (sliderElement) {
      sliderElement.scrollTo({
        left: sliderElement.scrollLeft - 100,
        behavior: "smooth",
      });
    }
  };

  const setSelected = (value) => {
    dispatch(
      setAllFilter({
        selectedDriverClass: value,
      })
    );
  };
  return (
    <Box>
      <Box position={"relative"}>
        <Box position={"absolute"} left={"1px"} top={"32px"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToRight}>
            <KeyboardArrowLeft />
          </IconButton>
          {/* )} */}
        </Box>
        <Box position={"absolute"} right={"1px"} top={"32px"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToLeft}>
            <KeyboardArrowRight />
          </IconButton>
          {/* )} */}
        </Box>
        <Box
          ml={"51px"}
          mr={"51px"}
          pb={"25px"}
          display={"flex"}
          alignItems={"center"}
          gap={"8px"}
          maxHeight={"189px"}
          overflow={"auto"}
          maxWidth={"820px"}
          ref={sliderRef}
        >
          {driverOptions &&
            driverOptions
              .filter((el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let selected = selectedDriverClass;
                return (
                  <Box key={item?.id} sx={{ cursor: "pointer" }}>
                    <Box
                      display="flex"
                      justifyContent={"center"}
                      alignItems="center"
                      width="94px"
                      borderRadius={"12px"}
                      height="94px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={"0 auto"}
                      sx={{
                        border: selected?.includes(item?.id)
                          ? "1px solid "
                          : "none",
                        borderColor: selected?.includes(item?.id)
                          ? "success.main"
                          : "none",
                      }}
                      onClick={() => {
                        console.log("selected", selected, item);
                        if (selected?.includes(item?.id)) {
                          setSelected(
                            selected.filter((name) => name !== item?.id)
                          );
                        } else {
                          setSelected([...selected, item?.id]);
                        }
                      }}
                    >
                      <Typography3
                        color={
                          selected?.includes(item?.id)
                            ? "success.main"
                            : "black"
                        }
                        variant="body1"
                      >
                        {item?.name.slice(0, 2).toUpperCase()}
                      </Typography3>
                      {selected?.includes(item?.id) && (
                        <CheckCircle
                          sx={{
                            color: "success.main",
                            position: "absolute",
                            bottom: "6px",
                            right: "4px",
                          }}
                        />
                      )}
                      {selected?.includes(item?.id) && (
                        <IconButton
                          sx={{
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            bgcolor: "#E6E6E6",
                          }}
                        >
                          <Close
                            sx={{
                              color: "text.primary",
                              fontSize: "12px",
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={item.name}>
                      <Typography
                        color={
                          selected?.includes(item?.id)
                            ? "success.main"
                            : "black"
                        }
                        sx={{
                          fontSize: "12px",
                          maxWidth: "97px",
                          margin: "0 auto",
                        }}
                      >
                        {item?.name?.slice(0, 12)}{" "}
                        {item?.name.length >= 12 ? "..." : ""}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })}
        </Box>
      </Box>
    </Box>
  );
}

export default DriverName;
