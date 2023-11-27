import {
  ClickAwayListener,
  Divider,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Box,
  TextField,
  InputAdornment
} from '@mui/material';
import Popper from '@mui/material/Popper';
import Fade from '@mui/material/Fade';
import ResetButton from '../../../../ResetButton';
import {
  Add,
  Check,
  ChevronLeft,
  ChevronRight,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Remove,
  Search
} from '@mui/icons-material';
import React, { useEffect, useRef, useState } from 'react';
import whiteDustbinsSvg from '../../../../../../../../../assets/images/white-dustbins.svg';
import whiteClipboardSvg from '../../../../../../../../../assets/images/white-clipboard.svg';
import whitePencilSvg from '../../../../../../../../../assets/images/white-pencil.svg';
import greenEyeSvg from '../../../../../../../../../assets/images/green-eye.svg';
import whiteEyeSvg from '../../../../../../../../../assets/images/light-eye.svg';
import greenDustbinSvg from '../../../../../../../../../assets/images/green-dustbin.svg';
import greenClipboardSvg from '../../../../../../../../../assets/images/green-clipboard.svg';
import greenEditSvg from '../../../../../../../../../assets/images/green-edit.svg';

import { BackButton } from '@/Components/Buttons';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteWorkplanRuleDelete,
  setWorkplanAllFilter
} from '@/Redux/Action/workplanAction';
import { translate } from '@/helpers/common';
import CustomDialog from '@/Components/CustomDialog';
import ShowRule from './ShowRule';

const WasteCategoryList = ({
  handleReset,
  setMode,
  setActiveTab,
  setNameMode
}) => {
  const dispatch = useDispatch();
  const sliderRef = useRef();

  const [search, setSearch] = useState('');
  const [filtered, setfiltered] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedWaste, setSelectedWaste] = useState(null);
  const [selectedShowWaste, setSelectedShowWaste] = useState(null);

  const { allSelectedRuleList, ruleList } = useSelector(
    (state) => state.workplanReducer
  );

  const handleAddRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        allSelectedRuleList: [...allSelectedRuleList, data?.id]
      })
    );
  };
  const handleRemoveRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        allSelectedRuleList: allSelectedRuleList?.filter(
          (el) => el !== data?.id
        )
      })
    );
  };

  useEffect(() => {
    if (ruleList) {
      setfiltered(
        ruleList.filter((el) =>
          el?.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setfiltered([]);
    }
  }, [search]);

  const handleClickOpenDelete = (workplan) => {
    setOpenDelete(workplan);
  };

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    console.log('openDelete', openDelete);
    dispatch(deleteWorkplanRuleDelete(openDelete));
    setOpenDelete(false);
  };

  const scrollToLeft = () => {
    sliderRef.current.scrollLeft += 100;
  };

  const scrollToRight = () => {
    sliderRef.current.scrollLeft += -100;
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <CustomDialog
        onClose={handleCloseDeleteModal}
        open={openDelete}
        onConfirm={handleConfirmDelete}
        title={'Are you sure you want to delete the waste category?'}
      />
      <Box mt={'20px'}>
        <Divider />
        <Box
          m={'10px 0'}
          width={'max-content'}
          sx={{ cursor: 'pointer' }}
          padding={'8px 16px 8px 22px'}
          bgcolor={'#FBFAFA'}
          border={'1px solid #DDDDDD'}
          borderRadius={'40px'}
          onClick={() => {
            setMode('Add');
            dispatch(
              setWorkplanAllFilter({
                newRule: {
                  containers: [],
                  name: '',
                  regular_bin_vehicles: [],
                  larger_container_vehicles: [],
                  container_groups: [],
                  container_sites: [],

                  container_regions: [],

                  type: 'new'
                }
              })
            );
          }}
        >
          <Typography sx={{ whiteSpace: 'noWrap' }}>
            {translate('Create New Waste Category List')} {'>'}{' '}
          </Typography>
        </Box>

        <Divider />
        <Box
          pb={'10px'}
          pt={'10px'}
          display={'flex'}
          alignItems={'start'}
          justifyContent={'space-between'}
        >
          <MuiTypography
            sx={{
              whiteSpace: 'noWrap',
              marginTop: '18px',
              marginLeft: '7px',
              fontWeight: 500,
              padding: 0,
              margin: 0
            }}
          >
            {translate('Select Waste Category List')}(
            {allSelectedRuleList && allSelectedRuleList?.length})
          </MuiTypography>

          <Box display={'flex'} alignItems={'center'}>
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
            <Box>
              <IconButton onClick={scrollToRight}>
                <KeyboardArrowLeft />
              </IconButton>
              <IconButton onClick={scrollToLeft}>
                <KeyboardArrowRight />
              </IconButton>
            </Box>
          </Box>
        </Box>

        <Box
          display={'flex'}
          gap={'12px'}
          overflow={'auto hidden'}
          paddingBottom={'25px'}
          ref={sliderRef}
        >
          {filtered &&
            filtered?.map((rule) => (
              <SingleWasteCategory1
                edit={true}
                key={rule?.id}
                rule={rule}
                setMode={setMode}
                selectedRuleList={allSelectedRuleList}
                handleAddRule={handleAddRule}
                handleRemoveRule={handleRemoveRule}
                setNameMode={setNameMode}
                handleClickOpenDelete={handleClickOpenDelete}
                selectedWaste={selectedWaste}
                setSelectedWaste={setSelectedWaste}
                setSelectedShowWaste={setSelectedShowWaste}
                selectedShowWaste={selectedShowWaste}
              />
            ))}
        </Box>
      </Box>
      {selectedShowWaste && (
        <Box>
          <Divider />
          <Box>
            <ShowRule selectedShowWaste={selectedShowWaste} />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export const SingleWasteCategory1 = ({
  edit = true,
  rule,
  setMode,

  selectedRuleList,
  key,

  handleAddRule,
  handleRemoveRule,
  setNameMode,
  handleClickOpenDelete,
  selectedWaste,
  setSelectedWaste,
  setSelectedShowWaste,
  selectedShowWaste
}) => {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);

  const handleClick = (event) => {
    event.stopPropagation();

    if (checkifSelected(rule)) {
      handleRemoveRule(rule);
    } else {
      handleAddRule(rule);
    }
  };
  const handleClickEye = (event) => {
    event.stopPropagation();

    setSelectedShowWaste((prev) => (prev?.id === rule?.id ? null : rule));
  };
  let open = selectedWaste?.id === rule?.id;

  const checkifSelected = (threshold) =>
    selectedRuleList?.find((el) => el === threshold?.id);

  const ruleInfo = [
    { label: 'container', value: rule?.containers },
    {
      label: 'container groups',
      value: rule?.container_groups
    },
    { label: 'container regions', value: rule?.container_regions },
    { label: 'container sites', value: rule?.container_sites },
    { label: 'regular bin vehicles', value: rule?.regular_bin_vehicles },
    { label: 'larger container vehicles', value: rule?.regular_bin_vehicles }
  ];

  const [hover, setHover] = React.useState('');
  return (
    <div key={key}>
      <Box
        onMouseOver={() => setMouseOver(true)}
        onMouseLeave={() => setMouseOver(false)}
        display={'flex'}
        alignItems={'end'}
        justifyContent={'center'}
        width={'147px'}
        height={'147px'}
        overflow={'hidden'}
        bgcolor={'#EEEEEE'}
        p={'9px'}
        onClick={(e) => handleClick(e)}
        position={'relative'}
        borderRadius={'8px'}
        border={checkifSelected(rule) ? '1px solid #DDDDDD' : 'none'}
        sx={{
          border: (theme) =>
            checkifSelected(rule)
              ? '1px solid' + theme.palette.success.main
              : '1px solid #DDDDDD',
          cursor: 'pointer'
        }}
      >
        <Box display={'flex'} width={'100%'} height={'100%'} gap={'10px'}>
          <Box
            display={'flex'}
            alignItems={'start'}
            justifyContent={'space-between'}
            height={'100%'}
            flexDirection={'column'}
            gap={'10px'}
          >
            <Box>
              <Box
                display={'flex'}
                alignItems={'center'}
                justifyContent={'center'}
                width={'20px'}
                height={'20px'}
                bgcolor={'#fff'}
                border={'1px solid rgba(221, 221, 221, 0.8667)'}
                borderRadius={'50%'}
                padding={'13px'}
              >
                {checkifSelected(rule) && (
                  <Check color="success" fontSize="small" />
                )}
              </Box>
            </Box>

            <Typography
              sx={{
                color: (theme) =>
                  checkifSelected(rule) ? theme.palette.success.main : 'black',
                width: '88px',
                overflowWrap: 'break-word'
              }}
              fontWeight={600}
            >
              {rule?.name}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              visibility: mouseOver ? 'visible' : 'hidden',
              alignItems: 'center',
              gap: '7px',
              flexDirection: 'column'
            }}
          >
            <img
              src={hover === 'delete' ? greenDustbinSvg : whiteDustbinsSvg}
              alt="dustbin"
              onClick={() => {
                handleClickOpenDelete(rule);
              }}
              onMouseOver={() => setHover('delete')}
              onMouseLeave={() => setHover('')}
            />
            <img
              src={
                hover === 'clipboard' ? greenClipboardSvg : whiteClipboardSvg
              }
              alt="eye"
              onMouseOver={() => setHover('clipboard')}
              onMouseLeave={() => setHover('')}
            />

            <img
              src={hover === 'edit' ? greenEditSvg : whitePencilSvg}
              alt="eye"
              onClick={() => {
                dispatch(
                  setWorkplanAllFilter({
                    newRule: rule
                  })
                );
                setMode('create');
                setNameMode('saved');
              }}
              onMouseOver={() => setHover('edit')}
              onMouseLeave={() => setHover('')}
            />
            <img
              src={
                hover === 'eye' || selectedShowWaste?.id === rule?.id
                  ? greenEyeSvg
                  : whiteEyeSvg
              }
              alt="eye"
              onClick={handleClickEye}
              onMouseOver={() => setHover('eye')}
              onMouseLeave={() => setHover('')}
            />
          </Box>
        </Box>
      </Box>
    </div>
  );
};

export default WasteCategoryList;
