import { Box, Card, styled } from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWorkplan,
  setWorkplanAllFilter,
} from "../../../../Redux/Action/workplanAction";

import WorkplanList from "./WorkplanList";
import WorkpanListHeader from "./WorkplanListHeader";
import WorkplanTab from "./WorkplanTab";


function WorkpanReportList({ setWorkplanMode }) {
  const { cityData, activeWpTab } = useSelector((state) => state.workplanReducer);

  const [search, setSearch] = useState("");


  const [selectedCity, setSelectedCity] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);
  console.log("location", cityData);

  const dispatch = useDispatch();
const setActive = (value)=>{
  dispatch(setWorkplanAllFilter({
    activeWpTab:value
  }))
}
  const handleChange = (event, value) => {
    dispatch(
      setWorkplanAllFilter({
        page: value - 1,
      })
    );

    dispatch(fetchWorkplan());
  };

  return (
    <Box mt={"15px"}>
      <WorkplanTab setActive={setActive} active={activeWpTab} />
      <Card sx={{ height: "100%" }}>
        <WorkpanListHeader
          selectedCity={selectedCity}
          search={search}
          setSearch={setSearch}
          setSelectedCity={setSelectedCity}
          cityData={cityData}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        <WorkplanList handleChange={handleChange} />
      </Card>
    </Box>
  );
}

export default WorkpanReportList;
