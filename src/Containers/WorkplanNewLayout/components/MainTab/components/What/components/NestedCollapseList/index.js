import {
  Button,
  Typography as MuiTypography,
  styled
} from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import { useLocation } from "react-router-dom";
import CollapseList from "../CollapseList";
import { setFilter } from "@/Redux/Action/filterAction";
import { useTranslation } from "react-i18next";

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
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
const NestedCollapseList = ({
  enableTab,
  handleReset,
  title,
  handleSetTab,
  activeTab,
}) => {
  const dispatch = useDispatch();
  const { custom_full_alarm } = useSelector((state) => state.workplanReducer);
  const { Locations } = useSelector((state) => state.locationReducer);

  const [nestedTab, setNestedTab] = useState(null);
  const {t:translate} = useTranslation()

  const location = useLocation();

  const test = [
    {
      title: 'Entrance Point',
      name: "Entrance Point",
      value: "Entrance Point",
      options: Locations,
      filterName: "vehicleType",
      filterValue: [],
      showOnlyName: "selectedEntrancePoint",
      singleSelect: false
    },
    {
      title: 'Exit Point',
      name: "Exit Point",
      value: "Exit Point",
      options: Locations,
      filterName: "vehicleType",
      filterValue: [],
      showOnlyName: "selectedExitPoint",
      singleSelect: false
    }
  ]
  const filterState = useSelector((state) => state.filterReducer);
  console.log('filterState', filterState)


  const handleSetNestedTab = (value) => {
    setNestedTab(value)
  }
  const handleAddVechile = (option, showOnlyName, single = false) => {
    if (!single) {
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [...filterState[showOnlyName], option],
        })
      );
    } else {
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [option],
        })
      );
    }
  };
  const handleRemoveVechile = (option, showOnlyName) => {
    dispatch(
      setFilter({
        name: showOnlyName,
        value: filterState[showOnlyName].filter((el) => el !== option),
      })
    );
  };

  return (
    <Box>
      {enableTab === activeTab ? (
        <Box display={"flex"} flexDirection={"column"}>
          {nestedTab === null && <Box>

            <Button onClick={() => handleSetTab(null)}>
              Back
            </Button>
          </Box>}
          {test.map((option, index) => (
            <CollapseList
              key={index}
              displaySelectedValue
              selectedData={filterState[option?.showOnlyName]}
              handleAddData={(data) =>
                handleAddVechile(
                  data,
                  option?.showOnlyName,
                  option?.singleSelect ?? false
                )
              }
              handleRemoveData={(data) =>
                handleRemoveVechile(data, option?.showOnlyName)
              }
              enableTab={nestedTab}
              handleReset={handleReset}
              title={option?.name}
              handleSetTab={handleSetNestedTab}
              data={option?.options}
              activeTab={option?.name}
              handleAddParentData={() => { }}
              handleRemoveParentData={() => { }}
              parentSelected={true}
              showSelected={false}
              singleSelect={option?.singleSelect}
            />
          ))}


        </Box>
      ) : enableTab === null ? (
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            p={"16px 0"}
            borderBottom={"1px solid #E2E2E2"}
            flexDirection={localStorage.getItem('language') === 'he' && (location.pathname.includes('dashboard') || location.pathname.includes('reports')) ? 'row-reverse' : 'row'}
          >
            <Button
              onClick={() => {
                handleSetTab(activeTab);

              }}
              sx={{ flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row' }}
            >
              <Typography3
                sx={{ textTransform: "capitalize" }}
              >
                {title ? translate(title) : ''}

              </Typography3>
              {
                <ArrowForwardIos
                  sx={{
                    width: "12px",
                    height: "12px",
                    marginLeft: localStorage.getItem('language') === 'he' ? "0px" : '5px',
                    marginRight: localStorage.getItem('language') === 'he' ? "5px" : '0px',
                    color: "black",
                    transform: localStorage.getItem('language') === 'he' ? 'rotateZ(180deg)' : ''
                  }}
                />
              }


            </Button>


          </Box>
        </Box>
      ) : (
        <></>
      )}
      {/* <ResetButton handleReset={handleReset} /> */}
    </Box>
  );
};

export default NestedCollapseList;
