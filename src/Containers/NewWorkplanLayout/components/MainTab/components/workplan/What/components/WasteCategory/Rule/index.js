import { Box, Divider, IconButton, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import Source from './SourceRule';
import eyeGreenSvg from '../../../../../../../../../../assets/images/eyeGreen.svg';
import eyeBlackSvg from '../../../../../../../../../../assets/images/eyeBlack.svg';
import dustbinRoundedSvg from '../../../../../../../../../../assets/images/dusbinRounded.svg';
import closedSvg from '../../../../../../../../../../assets/images/closeRed.svg';
import tickRoundedSvg from '../../../../../../../../../../assets/images/tickRed.svg';
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import { translate } from '@/helpers/common';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  deleteWorkplanRuleDelete,
  setWorkplanAllFilter
} from '@/Redux/Action/workplanAction';
import CollapseList from './RuleCollapseList';
import { BiChevronsDown } from 'react-icons/bi';
import { OuterCollapseList } from './OuterCollapseList';
import { getRegionList } from '@/Redux/Action/regionAction';

function Rule({ handleReset, mode, setMode, enableTab, setEnableTab }) {
  const dispatch = useDispatch();
  const [currentTab, setCurrentTab] = useState('');
  const ruleRef = useRef(null);
  const {
    newRule,
    ruleList,
    selectedRuleList,
    vehicleListing,
    containerGroupOptions,
    containerOptions,
    containergroupResponse,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.workplanReducer);

  const { allContainers } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const { containers, containerSiteOptions } = useSelector(
    (state) => state.filterReducer
  );

  const {
    containers: newRuleContainers,
    regular_bin_vehicles,
    container_groups,
    container_sites,
    larger_container_vehicles,
    container_regions
  } = newRule;
  console.log('rrrr', ruleList);

  const handleAddVechile = (vechile, type) => {
    console.log('ttype', type, vechile, containerOptions);
    if (type === 'container') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: [...newRuleContainers, vechile]
            // regular_bin_vehicles: [],
          }
        })
      );
    } else if (type === 'containerGroup') {
      // let finalGroupId = [...container_groups, vechile?.value];

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   const groupContainers = data?.containers ?? [];

      //   selectedContainers = [...selectedContainers, ...groupContainers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: [...container_groups, vechile]
            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          }
        })
      );
    } else if (type === 'containerRegion') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: [...container_regions, vechile]
          }
        })
      );
    } else if (type === 'containerSite') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: [...container_sites, vechile]
          }
        })
      );
    } else if (type === 'regular') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile]
            // containers: [],
          }
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile]
            // containers: [],
          }
        })
      );
    }
  };
  const handleRemoveVechile = (vechile, type) => {
    console.log('tttype', type, newRule, vechile);
    if (type === 'container') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: newRuleContainers?.filter((el) =>
              el.hasOwnProperty('value')
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            )
            // regular_bin_vehicles: [],
          }
        })
      );
    } else if (type === 'containerGroup') {
      // let finalGroupId = containerGroup.filter((el) => el !== vechile?.value);

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   selectedContainers = [...selectedContainers, ...data?.containers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: container_groups?.filter((el) =>
              el.hasOwnProperty('value')
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            )

            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          }
        })
      );
    } else if (type === 'containerRegion') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: container_regions?.filter((el) =>
              el.hasOwnProperty('value')
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            )
          }
        })
      );
    } else if (type === 'containerSite') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: container_sites?.filter((el) => el !== vechile)
          }
        })
      );
      console.log(
        'tttype',
        container_sites?.filter((el) => el !== vechile)
      );
    } else if (type === 'regular') {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: regular_bin_vehicles?.filter((el) =>
              el.hasOwnProperty('value')
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            )
            // containers: [],
          }
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile]
            // containers: [],
          }
        })
      );
    }
  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };
  const handleSelectAll = (type) => {
    console.log('containerOptions', containerOptions);
    if (type === 'container') {
      if (newRuleContainers?.length === containerOptions?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              containers: []
              // regular_bin_vehicles: [],
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              containers: containerOptions
              // regular_bin_vehicles: [],
            }
          })
        );
      }
    }

    if (type === 'containerGroup') {
      if (container_groups?.length === containerGroupOptions?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_groups: []
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_groups: containerGroupOptions
            }
          })
        );
      }
    }
    if (type === 'containerRegion') {
      if (container_regions?.length === Region?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_regions: []
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_regions: Region
                ? Region.map((el) => ({
                    name: el?.name,
                    value: el?.id
                  }))
                : []
            }
          })
        );
      }
    }
    if (type === 'containerSite') {
      if (container_sites?.length === Sites?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_sites: []
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              container_sites: Sites
                ? Sites.map((el) => ({
                    name: el?.name,
                    value: el?.id
                  }))
                : []
            }
          })
        );
      }
    }
    if (type === 'regular') {
      if (regular_bin_vehicles?.length === vehicleListing?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              regular_bin_vehicles: []
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,

              regular_bin_vehicles: !!vehicleListing.length
                ? vehicleListing.map((el) => ({
                    name: el?.licence_plate,
                    value: el?.id
                  }))
                : []
            }
          })
        );
      }
    }
    if (type === 'large') {
      if (larger_container_vehicles?.length === vehicleListing?.length) {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              larger_container_vehicles: []
            }
          })
        );
      } else {
        dispatch(
          setWorkplanAllFilter({
            newRule: {
              ...newRule,
              larger_container_vehicles: !!vehicleListing.length
                ? vehicleListing.map((el) => ({
                    name: el?.licence_plate,
                    value: el?.id
                  }))
                : []
            }
          })
        );
      }
    }
  };

  console.log(
    'containerOptions',
    containerOptions,
    newRuleContainers,

    containerGroupOptions,
    container_sites,
    newRule
  );
  console.log('newrr', newRule);
  return (
    <div>
      <Box className={'test'} height={'300px'}>
        <Box></Box>

        <OuterCollapseList
          thisTab={'sensor-container'}
          title={'Sensor Based Containers'}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          {console.log('allContainers', allContainers)}
          <CollapseList
            selectedData={newRuleContainers}
            handleAddData={(label, data) => {
              handleAddVechile(data, 'container');
            }}
            handleRemoveData={(label, data) => {
              handleRemoveVechile(data, 'container');
            }}
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Containers'}
            handleSetTab={handleSetTab}
            data={
              !!allContainers.length
                ? allContainers.map((el) => ({
                    name: el?.container_name,
                    value: el?.id
                  }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab('containers');
            }}
            parentSelected={newRuleContainers?.length !== 0}
            activeTab={'containers'}
            handleSelectAll={() => handleSelectAll('container')}
          />
          <CollapseList
            selectedData={container_groups}
            handleAddData={(label, data) =>
              handleAddVechile(data, 'containerGroup')
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, 'containerGroup')
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={translate('Containers Group')}
            handleSetTab={handleSetTab}
            data={containerGroupOptions}
            handleAddParentData={() => {
              handleSetTab('containerGroup');
            }}
            parentSelected={container_groups?.length !== 0}
            activeTab={'containerGroup'}
            handleSelectAll={() => handleSelectAll('containerGroup')}
          />
          <CollapseList
            selectedData={container_regions}
            handleAddData={(label, data) =>
              handleAddVechile(data, 'containerRegion')
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, 'containerRegion')
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={translate('Containers Region')}
            handleSetTab={handleSetTab}
            data={
              Region
                ? Region.filter((el) =>
                    !!selectedRegion.length
                      ? selectedRegion.includes(el?.name)
                      : true
                  ).map((el) => ({
                    name: el?.name,
                    value: el?.id
                  }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab('containerRegion');
            }}
            parentSelected={container_regions?.length !== 0}
            activeTab={'containerRegion'}
            handleSelectAll={() => handleSelectAll('containerRegion')}
          />
          {console.log('Sites', Sites)}
          <CollapseList
            selectedData={container_sites}
            handleAddData={(label, data) =>
              handleAddVechile(data, 'containerSite')
            }
            handleRemoveData={(label, data) =>
              handleRemoveVechile(data, 'containerSite')
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Container Site'}
            handleSetTab={handleSetTab}
            data={
              Sites
                ? Sites.filter((el) =>
                    !!selectedSite.length
                      ? selectedSite.includes(el?.name)
                      : true
                  ).map((el) => ({
                    name: el?.name,
                    value: el?.id
                  }))
                : []
            }
            handleAddParentData={() => {
              handleSetTab('containerSite');
            }}
            parentSelected={container_sites?.length !== 0}
            activeTab={'containerSite'}
            handleSelectAll={() => handleSelectAll('containerSite')}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={'regular-bins'}
          title={'Regular Bins'}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          <CollapseList
            selectedData={regular_bin_vehicles}
            handleAddData={(el) => handleAddVechile(el, 'regular')}
            handleRemoveData={(el) => handleRemoveVechile(el, 'regular')}
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Vehicle List'}
            handleSetTab={handleSetTab}
            data={vehicleListing?.map((el) => el?.id)}
            handleAddParentData={() => {
              handleSetTab('regular');
            }}
            parentSelected={regular_bin_vehicles?.length !== 0}
            activeTab={'regular'}
            handleSelectAll={() => handleSelectAll('regular')}
          />
        </OuterCollapseList>
        <OuterCollapseList
          thisTab={'large-containers'}
          title={'Large Containers'}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          handleSetTab={handleSetTab}
        >
          <CollapseList
            selectedData={larger_container_vehicles}
            handleAddData={(el) => handleAddVechile(el, 'large')}
            handleRemoveData={(el) => handleRemoveVechile(el, 'large')}
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Vehicle List'}
            handleSetTab={handleSetTab}
            data={vehicleListing?.map((el) => el?.id)}
            handleAddParentData={() => {
              handleSetTab('large');
            }}
            parentSelected={larger_container_vehicles?.length !== 0}
            activeTab={'large'}
            handleSelectAll={() => handleSelectAll('large')}
          />
        </OuterCollapseList>
      </Box>
    </div>
  );
}

export default Rule;
