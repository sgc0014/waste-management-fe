import { setWorkplanAllFilter } from '@/Redux/Action/workplanAction';
import { translate } from '@/helpers/common';
import {
  ArrowForward,
  CheckCircle,
  Close,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search
} from '@mui/icons-material';
import {
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material';
import { styled } from '@mui/system';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? '#A1A5B7' : '#fff',
  color: active ? '#fff' : '#7E8299',
  border: active ? `1px solid #A1A5B7` : `1px solid #DDDDDD`,
  height: '36px'
}));

function ShowRule({ selectedShowWaste }) {
  console.log('selectedShowWaste', selectedShowWaste);
  const dispatch = useDispatch();
  const [currentTab, setCurrentTab] = useState('');
  const ruleRef = useRef(null);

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
  } = selectedShowWaste;

  const handleSetTab = (value) => {};

  return (
    <div>
      <Box>
        <Box>
          {!!newRuleContainers.length && (
            <SliderComp
              selectedData={newRuleContainers}
              handleAddData={(label, data) => {
                {
                }
              }}
              handleRemoveData={(label, data) => {
                {
                }
              }}
              title={'Containers'}
              handleSetTab={handleSetTab}
              data={[]}
              handleAddParentData={() => {
                handleSetTab('containers');
              }}
              parentSelected={newRuleContainers?.length !== 0}
              activeTab={'containers'}
              handleSelectAll={() => {}}
            />
          )}

          {!!container_groups.length && (
            <SliderComp
              selectedData={container_groups}
              handleAddData={(label, data) => {}}
              handleRemoveData={(label, data) => {}}
              title={translate('Containers Group')}
              handleSetTab={handleSetTab}
              handleAddParentData={() => {
                handleSetTab('containerGroup');
              }}
              parentSelected={container_groups?.length !== 0}
              activeTab={'containerGroup'}
              handleSelectAll={() => {}}
            />
          )}
          {!!container_regions.length && (
            <SliderComp
              selectedData={container_regions}
              handleAddData={(label, data) => {}}
              handleRemoveData={(label, data) => {}}
              title={translate('Containers Region')}
              handleSetTab={handleSetTab}
              handleAddParentData={() => {
                handleSetTab('containerRegion');
              }}
              parentSelected={container_regions?.length !== 0}
              activeTab={'containerRegion'}
              handleSelectAll={() => {}}
            />
          )}
          {!!container_sites.length && (
            <SliderComp
              selectedData={container_sites}
              handleAddData={(label, data) => {}}
              handleRemoveData={(label, data) => {}}
              title={'Container Site'}
              handleSetTab={handleSetTab}
              handleAddParentData={() => {
                handleSetTab('containerSite');
              }}
              parentSelected={container_sites?.length !== 0}
              activeTab={'containerSite'}
              handleSelectAll={() => {}}
            />
          )}
        </Box>
        <Box>
          {!!regular_bin_vehicles.length && (
            <SliderComp
              selectedData={regular_bin_vehicles}
              handleAddData={(el, data) => {}}
              handleRemoveData={(el, data) => {}}
              title={'Vehicle List'}
              handleSetTab={handleSetTab}
              handleAddParentData={() => {
                handleSetTab('regular');
              }}
              parentSelected={regular_bin_vehicles?.length !== 0}
              activeTab={'regular'}
              handleSelectAll={() => {}}
            />
          )}
        </Box>
        <Box>
          {!!larger_container_vehicles.length && (
            <SliderComp
              selectedData={larger_container_vehicles}
              handleAddData={(el, data) => {}}
              handleRemoveData={(el, data) => {}}
              title={'Vehicle List'}
              handleSetTab={handleSetTab}
              handleAddParentData={() => {
                handleSetTab('large');
              }}
              parentSelected={larger_container_vehicles?.length !== 0}
              activeTab={'large'}
              handleSelectAll={() => {}}
            />
          )}
        </Box>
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

export const SliderComp = ({
  activeTab,
  title,
  selectedData = [],

  handleAddParentData
}) => {
  console.log('selectedData', selectedData);
  const [search, setSearch] = useState('');
  const [filtered, setfiltered] = useState([]);

  const [isScrollable, setIsScrollable] = useState(true);

  useEffect(() => {
    if (selectedData) {
      setfiltered(selectedData);
    } else {
      setfiltered([]);
    }
  }, [search, activeTab]);
  const sliderRef = useRef();

  const scrollToLeft = () => {
    sliderRef.current.scrollLeft += 100;
  };

  const scrollToRight = () => {
    sliderRef.current.scrollLeft += -100;
  };

  return (
    <Box mt={'10px'} position={'relative'}>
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
        margin={'7px 40px 8px 28px'}
      >
        {filtered &&
          filtered.map((d) => {
            const final = selectedData
              ? selectedData.map((el) => el?.value ?? el ?? el?.id)
              : [];
            const selected =
              final?.includes(d?.value) ||
              final?.includes(d?.name) ||
              final?.includes(d?.vehicle_name) ||
              final?.includes(d) ||
              final?.includes(d?.id);
            const label = d?.name ?? d?.vehicle_name ?? d;

            return (
              <StyledChip
                active={true}
                onClick={() => {
                  if (selected) {
                  } else {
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

export default ShowRule;
