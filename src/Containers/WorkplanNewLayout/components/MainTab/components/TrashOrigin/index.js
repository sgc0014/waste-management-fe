import { getLinkedContainers } from "@/API/Container/Container";
import { getLinkedContainersGroups } from "@/API/Container/ContainerGroup";
import { ContainedButton } from "@/Components/Buttons";
import { getCityLinked } from "@/Redux/Action/cityAction";
import {
  getAllVehicleLimited,
  getLinkedVehicle,
} from "@/Redux/Action/fleetAction";
import { getRegionLinked } from "@/Redux/Action/regionAction";
import { getSiteLinked } from "@/Redux/Action/siteAction";
import {
  ALL_CONTAINER_GROUP,
  GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
} from "@/Redux/Action/types";
import { fetchDefaultSuccess } from "@/Redux/Action/workplanAction";
import { getLinkedZone } from "@/Redux/Action/zoneAction";
import { Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../../layout.module.css";
import SourceOrigin from "../Source";
import Wrapper from "../Wrapper";
import Destination from "./components/Destination";
import { getLinkedDriver } from "@/Redux/Action/driverAction";
import { useTranslation } from "react-i18next";

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: "18px",
}));

function TrashOrigin({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedVechile,
  setSelectedCity,
  setSelectedZone,
  selectedLocation,
  setSelectedLocation,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  stateDashboardType,
  setStateDashboardType,
  stateGroupBy,
  setStateGroupBy,
  handleFilter,
}) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const anchorRef = React.useRef(null);
  const {
    selectedCity: storeSelectedCity,
    selectedSite: storeSelectedSite,
    selectedRegion: storeSelectedRegion,
    selectedZone: storeSelectedZone,
  } = useSelector((state) => state.filterReducer);
  const { wasteOrigin } = useSelector((state) => state.workplanReducer);

  const { AuthData } = useSelector((state) => state.authReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const getText = () => {
    const arr = [
      ...storeSelectedCity,
      ...storeSelectedZone,
      ...storeSelectedSite,
      ...storeSelectedRegion,
    ];
    const text = !!arr.length ? arr.join(", ") : "";
    return text.length >= 8 ? `${text.slice(0, 8)} ...` : text;
  };

  const Icon = (color = "#7239EA") => {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask
          id="mask0_49_1743"
          style={{ maskType: "alpha" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="18"
          height="18"
        >
          <rect width="17.8598" height="17.8598" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_49_1743)">
          <path
            d="M8.92986 16.3715C7.90045 16.3715 6.93304 16.1761 6.02765 15.7855C5.12225 15.3948 4.33469 14.8646 3.66494 14.1948C2.9952 13.5251 2.46499 12.7375 2.07431 11.8321C1.68362 10.9267 1.48828 9.95932 1.48828 8.9299C1.48828 7.516 1.85726 6.21062 2.59522 5.01377C3.33317 3.81691 4.33469 2.90222 5.59976 2.26968C5.61216 2.50533 5.63696 2.74408 5.67417 2.98594C5.71138 3.22779 5.77339 3.50995 5.86021 3.83242C4.96722 4.37813 4.26337 5.10059 3.74866 5.99978C3.23395 6.89897 2.9766 7.87568 2.9766 8.9299C2.9766 10.5919 3.55332 11.9996 4.70677 13.153C5.86021 14.3064 7.26791 14.8832 8.92986 14.8832C10.5918 14.8832 11.9995 14.3064 13.153 13.153C14.3064 11.9996 14.8831 10.5919 14.8831 8.9299C14.8831 7.87568 14.6258 6.89587 14.1111 5.99048C13.5964 5.08508 12.8863 4.35953 11.9809 3.81381C12.0677 3.49134 12.1297 3.20918 12.167 2.96733C12.2042 2.72548 12.2352 2.49293 12.26 2.26968C13.525 2.90222 14.5266 3.81381 15.2645 5.00447C16.0025 6.19512 16.3714 7.5036 16.3714 8.9299C16.3714 9.95932 16.1761 10.9267 15.7854 11.8321C15.3947 12.7375 14.8645 13.5251 14.1948 14.1948C13.525 14.8646 12.7375 15.3948 11.8321 15.7855C10.9267 16.1761 9.95928 16.3715 8.92986 16.3715ZM8.92986 13.3949C7.6896 13.3949 6.63538 12.9608 5.76719 12.0926C4.89901 11.2244 4.46491 10.1702 4.46491 8.9299C4.46491 8.21055 4.62305 7.5346 4.93932 6.90207C5.25558 6.26953 5.70518 5.74242 6.2881 5.32073C6.35012 5.50677 6.41833 5.72072 6.49275 5.96257C6.56716 6.20442 6.66638 6.50518 6.79041 6.86486C6.51755 7.15012 6.30981 7.46639 6.16718 7.81366C6.02455 8.16094 5.95323 8.53302 5.95323 8.9299C5.95323 9.74848 6.24469 10.4492 6.82762 11.0321C7.41054 11.6151 8.11129 11.9065 8.92986 11.9065C9.74844 11.9065 10.4492 11.6151 11.0321 11.0321C11.615 10.4492 11.9065 9.74848 11.9065 8.9299C11.9065 8.53302 11.8352 8.16094 11.6926 7.81366C11.5499 7.46639 11.3422 7.15012 11.0693 6.86486C11.1685 6.5672 11.2585 6.29124 11.3391 6.03698C11.4197 5.78273 11.491 5.54398 11.553 5.32073C12.1359 5.74242 12.5886 6.26953 12.9111 6.90207C13.2336 7.5346 13.3948 8.21055 13.3948 8.9299C13.3948 10.1702 12.9607 11.2244 12.0925 12.0926C11.2244 12.9608 10.1701 13.3949 8.92986 13.3949ZM8.18571 6.32535C7.72681 4.93625 7.42604 3.95954 7.28341 3.39522C7.14078 2.8309 7.06947 2.31929 7.06947 1.8604C7.06947 1.33949 7.24931 0.899191 7.60898 0.539515C7.96866 0.179838 8.40895 0 8.92986 0C9.45078 0 9.89107 0.179838 10.2507 0.539515C10.6104 0.899191 10.7903 1.33949 10.7903 1.8604C10.7903 2.31929 10.7189 2.8309 10.5763 3.39522C10.4337 3.95954 10.1329 4.93625 9.67402 6.32535H8.18571ZM8.92986 10.4182C8.52058 10.4182 8.1702 10.2725 7.87874 9.98102C7.58728 9.68956 7.44155 9.33919 7.44155 8.9299C7.44155 8.52061 7.58728 8.17024 7.87874 7.87878C8.1702 7.58732 8.52058 7.44158 8.92986 7.44158C9.33915 7.44158 9.68953 7.58732 9.98099 7.87878C10.2725 8.17024 10.4182 8.52061 10.4182 8.9299C10.4182 9.33919 10.2725 9.68956 9.98099 9.98102C9.68953 10.2725 9.33915 10.4182 8.92986 10.4182Z"
            fill={color}
          />
        </g>
      </svg>
    );
  };

  const handleClickNext = () => {
    const filterData = {
      zone: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      siteIds: Sites?.filter((el) =>
        stateSelectedSite?.includes(el?.name)
      )?.map((el) => el?.id),
      city: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      region: Region?.filter((el) =>
        stateSelectedRegion?.includes(el?.name)
      )?.map((el) => el?.id),
    };
    dispatch(
      getLinkedVehicle({
        cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        zoneIds: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        siteIds: Sites?.filter((el) =>
          stateSelectedSite?.includes(el?.name)
        )?.map((el) => el?.id),
        regionIds: Region?.filter((el) =>
          stateSelectedRegion?.includes(el?.name)
        )?.map((el) => el?.id),
        customerIds: [],
      })
    );

    dispatch(
      getCityLinked({
        cityIds: [],
        zoneIds: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        siteIds: Sites?.filter((el) =>
          stateSelectedSite?.includes(el?.name)
        )?.map((el) => el?.id),
        regionIds: Region?.filter((el) =>
          stateSelectedRegion?.includes(el?.name)
        )?.map((el) => el?.id),
        customerIds: [],
      })
    );
    dispatch(
      getLinkedZone({
        cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        zoneIds: [],
        siteIds: Sites?.filter((el) =>
          stateSelectedSite?.includes(el?.name)
        )?.map((el) => el?.id),
        regionIds: Region?.filter((el) =>
          stateSelectedRegion?.includes(el?.name)
        )?.map((el) => el?.id),
        customerIds: [],
      })
    );
    dispatch(
      getRegionLinked({
        cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        zoneId: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        siteIds: Sites?.filter((el) =>
          stateSelectedSite?.includes(el?.name)
        )?.map((el) => el?.id),
        regionIds: [],
        customerIds: [],
      })
    );
    dispatch(
      getSiteLinked({
        cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        zoneIds: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
          (el) => el?.id
        ),
        siteIds: [],
        regionIds: Region?.filter((el) =>
          stateSelectedRegion?.includes(el?.name)
        )?.map((el) => el?.id),
        customerIds: [],
      })
    );
    getLinkedContainersGroups(
      [],
      Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      Region?.filter((el) => stateSelectedRegion?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      Sites?.filter((el) => stateSelectedSite?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      AuthData
    ).then((response) => {
      dispatch(
        fetchDefaultSuccess({
          containerGroupOptions:
            response?.data?.results.map((elem) => ({
              name: elem?.name,
              value: elem?.id,
            })) ?? [],
          containergroupResponse: response?.data?.results ?? [],
        })
      );
      dispatch({
        type: GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
        payload: response?.data?.results,
      });
    });
    getLinkedContainers(
      [],
      Sites?.filter((el) => stateSelectedSite?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      Region?.filter((el) => stateSelectedRegion?.includes(el?.name))?.map(
        (el) => el?.id
      ),

      Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      AuthData
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {});

    setActiveTab("analytic");
  };

  return (
    <div ref={anchorRef}>
      <Box>
        <Box
          onClick={() => {
            setActiveTab(activeTab === "where" ? null : "where");
            setTimeout(() => {
              toggleExpand(activeTab ? false : true);
            }, 600);
          }}
          position={"relative"}
          className={clsx(styles.normalBox, {
            [styles.active]: activeTab === "where",
          })}
        >
          {Icon(activeTab !== "where" ? "black" : undefined)}

          <Typography1
            sx={{
              color: (theme) =>
                activeTab === "where" ? theme.palette.primary.main : "black",
            }}
          >
            {translate("Trash Origin")}
          </Typography1>
        </Box>

        <Wrapper
          placement="bottom-end"
          transformOrigin="left bottom"
          expand={activeTab}
          activeTab={activeTab}
          anchorRef={anchorRef}
          activeValue={"where"}
        >
          <Box
            component={Paper}
            p={"22px 24px"}
            sx={{ borderRadius: "30px" }}
            boxShadow={"0px 4px 6px rgba(0, 0, 0, 0.08)"}
            width={"823px"}
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <SourceOrigin
              stateDashboardType={stateDashboardType}
              setStateDashboardType={setStateDashboardType}
              search={search}
              setSearch={setSearch}
              origin={wasteOrigin}
            />
            <Box height={"calc(44vh - 113px)"} overflow={"auto"}>
              <Destination
                selectedCity={selectedCity}
                selectedZone={selectedZone}
                selectedVechile={selectedVechile}
                setSelectedCity={setSelectedCity}
                setSelectedZone={setSelectedZone}
                setSelectedVechile={setSelectedVechile}
                selectedLocation={selectedLocation}
                setSelectedLocation={setSelectedLocation}
                stateSelectedSite={stateSelectedSite}
                setSelectedSite={setSelectedSite}
                stateSelectedRegion={stateSelectedRegion}
                setSelectedRegion={setSelectedRegion}
                stateDashboardType={stateDashboardType}
                search={search}
                handleFilter={handleFilter}
              />
            </Box>
            <Box m={"10px 15px 0 0"}>
              <ContainedButton
                onClick={() => {
                  handleClickNext();
                }}
              >
                {translate("Set Workplan Policy")}
              </ContainedButton>
            </Box>
          </Box>
        </Wrapper>
      </Box>
    </div>
  );
}

export default TrashOrigin;
