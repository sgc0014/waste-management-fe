import {
  Box,
  Divider,
  IconButton,
  Typography,
  Collapse,
  TextField,
  InputAdornment,
  Chip
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import Source from './SourceRule';
import eyeGreenSvg from '../../../../../../../../../../assets/images/eyeGreen.svg';
import eyeBlackSvg from '../../../../../../../../../../assets/images/eyeBlack.svg';
import dustbinRoundedSvg from '../../../../../../../../../../assets/images/dusbinRounded.svg';
import closedSvg from '../../../../../../../../../../assets/images/closeRed.svg';
import tickRoundedSvg from '../../../../../../../../../../assets/images/tickRed.svg';
import {
  ArrowForward,
  Check,
  CheckCircle,
  Close,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search
} from '@mui/icons-material';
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
import { styled } from '@mui/system';

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? '#A1A5B7' : '#fff',
  color: active ? '#fff' : '#7E8299',
  border: active ? `1px solid #A1A5B7` : `1px solid #DDDDDD`,
  height: '36px'
}));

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
            larger_container_vehicles: [...larger_container_vehicles, vechile]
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
            larger_container_vehicles: [...larger_container_vehicles, vechile]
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

        <Box mt={'10px'} display={'flex'} alignItems={'center'} gap="10px">
          <ParentCard
            setCurrentTab={setCurrentTab}
            title={'Sensor Based Containers'}
            active={'sensor-container'}
            currentTab={currentTab}
            onClick={() => setCurrentTab('sensor-container')}
          ></ParentCard>
          <ParentCard
            setCurrentTab={setCurrentTab}
            title={'Regular Bins'}
            active={'regular-bins'}
            currentTab={currentTab}
            onClick={() => setCurrentTab('regular-bins')}
          ></ParentCard>
          <ParentCard
            setCurrentTab={setCurrentTab}
            title={'Large Containers'}
            active={'large-containers'}
            currentTab={currentTab}
            onClick={() => setCurrentTab('large-containers')}
          ></ParentCard>
        </Box>
        {currentTab === 'sensor-container' && (
          <Box>
            <SliderComp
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

            <SliderComp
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
            <SliderComp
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
            <SliderComp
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
          </Box>
        )}
        {currentTab === 'regular-bins' && (
          <Box>
            <SliderComp
              selectedData={regular_bin_vehicles}
              handleAddData={(el, data) => handleAddVechile(data, 'regular')}
              handleRemoveData={(el, data) =>
                handleRemoveVechile(data, 'regular')
              }
              enableTab={enableTab}
              handleReset={handleReset}
              title={'Vehicle List'}
              handleSetTab={handleSetTab}
              data={
                vehicleListing
                  ? vehicleListing.map((el) => ({
                      name: el?.licence_plate,
                      value: el?.id
                    }))
                  : []
              }
              handleAddParentData={() => {
                handleSetTab('regular');
              }}
              parentSelected={regular_bin_vehicles?.length !== 0}
              activeTab={'regular'}
              handleSelectAll={() => handleSelectAll('regular')}
            />
          </Box>
        )}
        {currentTab === 'large-containers' && (
          <Box>
            <SliderComp
              selectedData={larger_container_vehicles}
              handleAddData={(el, data) => handleAddVechile(data, 'large')}
              handleRemoveData={(el, data) =>
                handleRemoveVechile(data, 'large')
              }
              enableTab={enableTab}
              handleReset={handleReset}
              title={'Vehicle List'}
              handleSetTab={handleSetTab}
              data={
                vehicleListing
                  ? vehicleListing.map((el) => ({
                      name: el?.licence_plate,
                      value: el?.id
                    }))
                  : []
              }
              handleAddParentData={() => {
                handleSetTab('large');
              }}
              parentSelected={larger_container_vehicles?.length !== 0}
              activeTab={'large'}
              handleSelectAll={() => handleSelectAll('large')}
            />
          </Box>
        )}
      </Box>
    </div>
  );
}

const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  background: '#F8F8F8',
  color: '#fff',
  border: `1px solid #E9E9ED`,
  height: '46px',
  position: 'relative'
}));
const ParentCard = ({ setCurrentTab, title, active, currentTab }) => {
  return (
    <Box
      display={'flex'}
      alignItems={'end'}
      justifyContent={'center'}
      width={'147px'}
      height={'147px'}
      bgcolor={'#EEEEEE'}
      p={'9px'}
      onClick={() =>
        active === currentTab ? setCurrentTab(null) : setCurrentTab(active)
      }
      position={'relative'}
      borderRadius={'8px'}
      border={active === currentTab ? '1px solid success' : 'none'}
      sx={{
        border: (theme) =>
          active === currentTab
            ? '1px solid' + theme.palette.success.main
            : 'black',
        cursor: 'pointer'
      }}
    >
      <Close style={{ position: 'absolute', top: '5px', right: '6px' }} />
      <Box display={'flex'} alignItems={'end'} gap={'10px'}>
        <Typography
          sx={{
            color: (theme) =>
              active === currentTab ? theme.palette.success.main : 'black'
          }}
          fontWeight={600}
        >
          {title}
        </Typography>
        {active === currentTab ? (
          <CheckCircle color="success" />
        ) : (
          <ArrowForward />
        )}
      </Box>
    </Box>
  );
};
export const SliderComp = ({
  handleReset,
  handleAddData,
  handleRemoveData,
  enableTab,
  activeTab,
  title,
  selectedData = [],
  handleSetTab,
  data,
  handleAddParentData,
  handleRemoveParentData = null,
  parentSelected,
  showSelected = false,
  disableMainTab,
  singleSelect = false,
  handleSelectAll = null,
  customValue = false
}) => {
  const [search, setSearch] = useState('');
  const [filtered, setfiltered] = useState([]);

  const [isScrollable, setIsScrollable] = useState(true);

  useEffect(() => {
    console.log('data====>', data);
    if (data) {
      let filteredData = data.filter((el) =>
        el?.hasOwnProperty('name')
          ? el?.name.toLowerCase().includes(search.toLowerCase())
          : String(el)?.toLowerCase().includes(search.toLowerCase())
      );

      // Custom sort function
      const final = selectedData
        ? selectedData.map((el) => el?.value ?? el ?? el?.id)
        : [];
      function customSort(a, b) {
        const isSelectedA =
          final?.includes(a?.value) ||
          final?.includes(a?.name) ||
          final?.includes(a) ||
          final?.includes(a?.id);
        // Check if 'a' is in the selected array

        // Check if 'b' is in the selected array
        const isSelectedB =
          final?.includes(b?.value) ||
          final?.includes(b?.name) ||
          final?.includes(b) ||
          final?.includes(b?.id);

        // If both are selected or both are not selected, do a regular sort
        if (isSelectedA === isSelectedB) {
          return 0;
        }

        // If 'a' is selected and 'b' is not, move 'a' to the top
        return isSelectedA ? -1 : 1;
      }

      // Sort the filtered data using the custom sort function
      filteredData.sort(customSort);
      setfiltered(filteredData);

      // Check if the content is scrollable
      const container = sliderRef.current;
      setIsScrollable(container.scrollWidth > container.clientWidth);
    } else {
      setfiltered([]);
    }
  }, [search, data, enableTab, activeTab]);
  const sliderRef = useRef();

  const scrollToLeft = () => {
    sliderRef.current.scrollLeft += 100;
  };

  const scrollToRight = () => {
    sliderRef.current.scrollLeft += -100;
  };

  return (
    <Box mt={'30px'} position={'relative'}>
      <StyledBox
        display={'flex'}
        alignItems="center"
        justifyContent="space-between"
        borderRadius={'50px'}
        p={'6px'}
        onClick={() => {
          if (handleAddParentData) {
            handleAddParentData();
          }
        }}
      >
        <Typography color="black">
          {title} {`(${filtered.length})`}
        </Typography>
        <TextField
          sx={{ maxWidth: '160px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: '33px',
              borderRadius: '40px'
            }
          }}
          placeholder={translate('Search')}
        />
      </StyledBox>
      <Box position={'absolute'} left={'1px'} top={'52px'}>
        {/* {isScrollable && ( */}
        <IconButton onClick={scrollToRight}>
          <KeyboardArrowLeft />
        </IconButton>
        {/* )} */}
      </Box>
      <Box
        ref={sliderRef}
        display="flex"
        alignItems="center"
        gap={'5px'}
        maxWidth={'100%'}
        overflow="auto"
        paddingBottom={'21px'}
        position={'relative'}
        pl={'9px'}
        margin={'7px 40px 8px 38px'}
      >
        {filtered &&
          filtered.map((d) => {
            const final = selectedData
              ? selectedData.map((el) => el?.value ?? el ?? el?.id)
              : [];
            const selected =
              final?.includes(d?.value) ||
              final?.includes(d?.name) ||
              final?.includes(d) ||
              final?.includes(d?.id);
            const label = d?.name ?? d;

            return (
              <StyledChip
                active={selected}
                onClick={() => {
                  if (selected) {
                    handleRemoveData(label, d);
                  } else {
                    handleAddData(label, d);
                  }
                }}
                label={label}
              ></StyledChip>
            );
          })}
      </Box>
      <Box position={'absolute'} right={'1px'} top={'50px'}>
        {/* {isScrollable && ( */}
        <IconButton onClick={scrollToLeft}>
          <KeyboardArrowRight />
        </IconButton>
        {/* )} */}
      </Box>
    </Box>
  );
};

export default Rule;
