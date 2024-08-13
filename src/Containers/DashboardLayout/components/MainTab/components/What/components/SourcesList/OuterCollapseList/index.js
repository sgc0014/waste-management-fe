import { Box, IconButton, Typography } from "@mui/material";
import { BiChevronsDown } from "react-icons/bi";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useTranslation } from "react-i18next";

export const OuterCollapseList = ({
  children,
  currentTab,
  setCurrentTab,
  thisTab,
  title,
  handleSetTab,
  type,
  setStateDashboardType,
}) => {
  const {t:translate} = useTranslation()

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem .5rem",
        }}
      >
        <Typography
          sx={{ fontWeight: "600", cursor: "pointer", fontSize: "1rem" }}
          onClick={() => {
            if (currentTab !== thisTab) {
              setStateDashboardType(type)

            } else {

            }
            setCurrentTab((prev) => (prev === thisTab ? "" : thisTab));
            handleSetTab(null);
          }}
        >
          {translate(title)}{" "}
          {currentTab === thisTab ? (
            <span style={{ fontSize: "1.2rem" }}>
              <BiChevronsDown />
            </span>
          ) : (
            <span>{">"}</span>
          )}
        </Typography>{" "}
        <Box display={"flex"} gap={"4px"}>
          <IconButton
            onClick={() => {
              setCurrentTab(thisTab)
              setStateDashboardType(type)

            }}
            disabled={currentTab === thisTab}
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
          >
            <AddIcon />
          </IconButton>

          <IconButton
            onClick={() => setCurrentTab("")}
            disabled={currentTab === ""}
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
          >
            <RemoveIcon />
          </IconButton>
        </Box>
      </Box>
      <Box
        sx={{
          display: currentTab === thisTab ? "block" : "none",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
