import { setAllFilter } from "@/Redux/Action/filterAction";
import { fetchWorkplanLimited } from "@/Redux/Action/workplanAction";
import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import {
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { styled } from "@mui/system";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : "#fff",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid black`,
  height: "36px",
  minWidth: "86px",
  "&&:hover": {
    background: active ? theme.palette.primary.main : "#fff",
  },
  "&&:focus": {
    background: active ? theme.palette.primary.main : "#fff",
  },
}));
const StyledChip1 = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.success1.main : "#fff",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.success1.main}`
    : `1px solid black`,
  height: "36px",
  minWidth: "86px",
  "&&:hover": {
    background: active ? theme.palette.success1.main : "#fff",
  },
  "&&:focus": {
    background: active ? theme.palette.success1.main : "#fff",
  },
}));
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
function Workplan({}) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allWorkplanList } = useSelector((state) => state.workplanReducer);

  const sliderRef = useRef();
  const [search, setSearch] = useState("");

  const { selectedWorkplan ,selectedWorkplanId} = useSelector(
    (state) => state.filterReducer
  );

  useEffect(() => {
    if(allWorkplanList &&allWorkplanList.length === 0){

      dispatch(fetchWorkplanLimited())
    }
  }, [])
  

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

  return (
    <Box>
      <Box margin={"12px 0"}>
        <Typography1>{translate("Select Workplan")}</Typography1>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        gap={"10px"}
        mb={"15px"}
      >
        <Box
          display="flex"
          alignItems="center"
          gap={"5px"}
          maxWidth={"100%"}
          overflow="auto"
          paddingBottom={"21px"}
          margin={"12px 0"}
        >
          <StyledChip label={"Workplan"} active={true} onClick={() => {}} />
        </Box>
        <TextField
          sx={{ maxWidth: "160px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: "33px",
            },
          }}
          placeholder={translate("Search")}
        />
      </Box>
      <Box position={"relative"}>
        <Box position={"absolute"} left={"1px"} top={"0"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToRight}>
            <KeyboardArrowLeft />
          </IconButton>
          {/* )} */}
        </Box>
        <Box position={"absolute"} right={"1px"} top={"0"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToLeft}>
            <KeyboardArrowRight />
          </IconButton>
          {/* )} */}
        </Box>
        <Box
          display={"flex"}
          alignItems={"center"}
          gap={"8px"}
          overflow={"auto"}
          maxWidth={"820px"}
          ref={sliderRef}
          margin={"0 38px"}
          pb={"30px"}
        >
          {allWorkplanList
            .filter((el) =>
              el?.name?.toLowerCase().includes(search.toLowerCase())
            )
            .map((item) => {
              let selected = selectedWorkplan?.includes(item?.name);

              return (
                <StyledChip1
                  label={item?.name}
                  active={selected}
                  onClick={() => {
                    if (selected) {
                      dispatch(
                        setAllFilter({
                          selectedWorkplan: selectedWorkplan.filter(
                            (d) =>d !== item?.name
                          ),
                          selectedWorkplanId: selectedWorkplanId.filter(
                            (d) =>d !== String(item?.id)
                          ),
                        })
                      );
                      return;
                    }
                    dispatch(
                      setAllFilter({
                        selectedWorkplan: [...selectedWorkplan, String(item?.name)],
                        selectedWorkplanId: [...selectedWorkplanId, String(item?.id)],
                      })
                    );
                  }}
                />
              );
            })}
        </Box>
      </Box>
    </Box>
  );
}

export default Workplan;
