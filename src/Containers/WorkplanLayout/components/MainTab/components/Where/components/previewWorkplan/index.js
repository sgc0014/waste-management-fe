import { Box, Button, Card, TextField, Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { setWorkplanAllFilter } from '../../../../../../../../Redux/Action/workplanAction';
import CustomAccordion from '../../../../../../../../Pages/Workplan/components/previewWorkplan/components/CustomAccordion';
import CustomSelect from '../../../../../../../../Components/CustomSelect';

function Preview({ toggleExpand, setActiveTab }) {
  const { selectedWorkplan, name, selectedCity, start_date, activeDriver } =
    useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch();

  const selectWorkplan = () => {
    dispatch(
      setWorkplanAllFilter({
        editWorkplan: selectedWorkplan,
        showWorkplanRoute: false,
        isCompareMode: false
      })
    );
    setTimeout(() => {
      setActiveTab('where');
    }, 200);
  };

  const getAssignedTo = () => {
    if (selectedWorkplan?.is_active === 'driver') {
      return selectedWorkplan && selectedWorkplan.drivers
        ? selectedWorkplan.drivers
          .map((el) => {
            return `${el?.first_name} ${el?.last_name}`;
          })
          .join(', ')
        : 'Not Assigned currently.';
    }
    return selectedWorkplan && selectedWorkplan.vehicles
      ? selectedWorkplan.vehicles
        .map((el) => {
          return `${el?.licence_plate}`;
        })
        .join(', ')
      : 'Not Assigned currently.';
  };
  const getActive = () => {
    if (selectedWorkplan?.is_active === 'driver') {
      return selectedWorkplan && selectedWorkplan.driver
        ? `${selectedWorkplan.driver?.first_name} ${selectedWorkplan.driver?.last_name}`
        : 'No active driver/vehicle';
    }
    return selectedWorkplan && selectedWorkplan.vehicle
      ? `${selectedWorkplan.vehicle?.licence_plate}`
      : 'No active driver/vehicle';
  };
  return (
    <Box maxWidth={'1140px'}>
      <Box textAlign={'left'} p={'10px'}>
        <Box>
          <Box maxHeight={'300px'} overflow={'auto'} pt={'20px'}>
            <Box pb={'30px'}>
              <Typography>{name}</Typography>
              <Typography variant="subtitle2">Preview</Typography>
              <Box display={'flex'} gap={'8px'} flexDirection={'column'}>
                <Typography variant="subtitle2">
                  City:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {selectedCity && selectedCity?.join(',')}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Start Date:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {start_date &&
                      moment(start_date).format('dddd DD MMMM YYYY ')}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Assigned to:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {getAssignedTo()}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Active:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {getActive()}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Created By:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {selectedWorkplan?.created_by
                      ? `${selectedWorkplan?.created_by?.first_name} ${selectedWorkplan?.created_by?.last_name}`
                      : '-'}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Last Execution:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {selectedWorkplan?.last_schedule_date
                      ? moment(selectedWorkplan?.last_schedule_date).format(
                        'D MMM YYYY '
                      )
                      : '-'}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Next Execution:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {selectedWorkplan?.next_schedule_date
                      ? moment(selectedWorkplan?.next_schedule_date).format(
                        'D MMM YYYY '
                      )
                      : '-'}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2">
                  Status:
                  <Typography
                    component={'span'}
                    fontSize={'14px'}
                    fontWeight={300}
                    color={'black'}
                  >
                    {' '}
                    {selectedWorkplan?.status ?? 'Inactive'}
                  </Typography>
                </Typography>
              </Box>
            </Box>
            <CustomAccordion title={'Where'}>
              <Where />
            </CustomAccordion>

            <CustomAccordion title={'When'}>
              <When />
            </CustomAccordion>

            <CustomAccordion title={'What'} isLast={true}>
              <What />
            </CustomAccordion>
          </Box>
          <Box pt={'10px'} textAlign={'end'}>
            <Button onClick={selectWorkplan}>
              <Typography fontSize={'small'} style={{ color: '#717171' }}>
                Edit
              </Typography>
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export const Where = () => {
  const { selectedWorkplan } = useSelector((state) => state.workplanReducer);
  return (
    <Box p={'20px'}>
      {!isEmpty(selectedWorkplan?.city_list) && (
        <Box mt={'10px'}>
          <Typography variant="subtitle2">Cities</Typography>
          {selectedWorkplan?.city_list.split(',').map((name) => (
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              {name}
            </Box>
          ))}
        </Box>
      )}
      {!isEmpty(selectedWorkplan?.zone_list) && (
        <Box mt={'10px'}>
          <Typography variant="subtitle2">Zones</Typography>
          {selectedWorkplan?.zone_list.split(',').map((name) => (
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              {name}
            </Box>
          ))}
        </Box>
      )}
      {!isEmpty(selectedWorkplan?.location_list) && (
        <Box mt={'10px'}>
          <Typography variant="subtitle2">Location</Typography>
          {selectedWorkplan?.location_list.split(',').map((name) => (
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              {name}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export const When = () => {
  const { selectedWorkplan } = useSelector((state) => state.workplanReducer);
  return (
    <Box p={'20px'}>
      <Box mt={'10px'}>
        <Typography variant="subtitle2">Working Period</Typography>
        <Box
          sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
          p={1}
          mb={'10px'}
          borderRadius={'7px'}
        >
          Every {selectedWorkplan?.period}{' '}
          {selectedWorkplan?.repeat === 'daily'
            ? 'Days'
            : selectedWorkplan?.repeat === 'weekly'
              ? 'Weeks'
              : 'Months'}
        </Box>
      </Box>
    </Box>
  );
};

export const What = () => {
  const {
    selectedWorkplan,
    containerAlarmsOptions,
    container_alarm,
    containers
  } = useSelector((state) => state.workplanReducer);
  return (
    <Box p={'20px'}>
      <Box>
        <Typography variant="subtitle2">Source</Typography>
        {!isEmpty(selectedWorkplan?.vehicle_list) && (
          <Box mt={'10px'}>
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              <Typography>
                <span>Trucks:</span>
                <Typography component={'span'} fontWeight={'300'}>
                  {' '}
                  {selectedWorkplan?.vehicle_list}
                </Typography>
              </Typography>
            </Box>
          </Box>
        )}
        {!isEmpty(selectedWorkplan?.container_id) && (
          <Box mt={'10px'}>
            <CustomSelect
              previewMode
              title={'Containers'}
              selected={selectedWorkplan?.container_id.split(',')}
              options={containers}
              handleClickRemove={(head) => { }}
              handleClickOption={(data) => { }}
            />
          </Box>
        )}
      </Box>
      <Box>
        <Typography variant="subtitle2">Target</Typography>
        {!isEmpty(selectedWorkplan?.vehicle_list) && (
          <Box mt={'10px'}>
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              <Typography>
                <span>Lifts:</span>
                <Typography
                  component={'span'}
                  variant="subtitle2"
                  fontWeight={'300'}
                >
                  {' '}
                  {selectedWorkplan?.lifts_quote}
                </Typography>
              </Typography>
            </Box>
          </Box>
        )}
        {!isEmpty(selectedWorkplan?.vehicle_list) && (
          <Box mt={'10px'}>
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              <Typography>
                <span>Lifts:</span>
                <Typography
                  component={'span'}
                  variant="subtitle2"
                  fontWeight={'300'}
                >
                  {' '}
                  {selectedWorkplan?.bins_quote}
                </Typography>
              </Typography>
            </Box>
          </Box>
        )}
        {!isEmpty(selectedWorkplan?.container_id) && (
          <Box mt={'10px'}>
            <Box
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`
              }}
              p={1}
              mb={'10px'}
              borderRadius={'7px'}
            >
              <Typography>
                <span>Container:</span>
                <Typography
                  component={'span'}
                  variant="subtitle2"
                  fontWeight={'300'}
                >
                  {' '}
                  {selectedWorkplan?.containers_quote}
                </Typography>
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
      <Box>
        <Typography variant="subtitle2">Threshold</Typography>
        <Box mt={'10px'}>
          <Box
            sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
            p={1}
            mb={'10px'}
            borderRadius={'7px'}
          >
            <Typography>
              <span>Collection Cause:</span>
              <Typography
                component={'span'}
                variant="subtitle2"
                fontWeight={'300'}
              >
                {' '}
                {selectedWorkplan?.container_alarm
                  ? selectedWorkplan?.container_alarm
                  : 'Disable'}
              </Typography>
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle2">Logic</Typography>
        <Box mt={'10px'}>
          <Box
            sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
            p={1}
            mb={'10px'}
            borderRadius={'7px'}
          >
            <Typography>
              <span>Best Route:</span>
              <Typography
                component={'span'}
                variant="subtitle2"
                fontWeight={'300'}
              >
                {' '}
                {selectedWorkplan?.best_route ? 'Enable' : 'Disable'}
              </Typography>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Preview;
