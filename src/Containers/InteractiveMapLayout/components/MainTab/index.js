import { Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { ToastContainer } from 'react-toastify';
import { translate } from '../../../../helpers/common';
import Filter from './components/Filter';

function MainTab({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  lastOpenActiveMapTab
}) {
  return (
    <Box display={'flex'} flexDirection={'column'} gridgap={'26px'}>
      <Box display={'flex'} justifyContent={'center'} gridgap={'32px'}>
        <Tabs value={0} onChange={() => {}}>
          <Tab label={translate('Interactive Map Filter')} color="black" />
        </Tabs>
      </Box>
      <ToastContainer />

      <div role="tabpanel">
        <Box
          display={'flex'}
          justifyContent={'center'}
          alignItems={'center'}
          mt={'33px'}
          gap={'25px'}
        >
          <Filter
            expand={expand}
            toggleExpand={toggleExpand}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            lastOpenActiveMapTab={lastOpenActiveMapTab}
          />

          {/* <Form.Select
            onChange={(e) => {
              localStorage.setItem("language", e?.target?.value);
              window.location.reload();
            }}
            style={{ width: "100px" }}
          >
            <option
              value="en"
              selected={
                localStorage.getItem("language") === "en" ||
                !localStorage.getItem("language")
              }
            >
              English
            </option>
            <option
              value="he"
              selected={localStorage.getItem("language") === "he"}
            >
              עברית
            </option>
          </Form.Select> */}
        </Box>
      </div>
    </Box>
  );
}

export default MainTab;
