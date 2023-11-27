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
    if (selectedWaste?.id === rule?.id) {
      setSelectedWaste(null);
      setSelectedShowWaste(null);
    } else {
      setSelectedWaste(rule);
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
        border={open ? '1px solid #DDDDDD' : 'none'}
        sx={{
          border: (theme) =>
            open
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
                {open && <Check color="success" fontSize="small" />}
              </Box>
            </Box>

            <Typography
              sx={{
                color: (theme) => (open ? theme.palette.success.main : 'black'),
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
              visibility: open ? 'visible' : 'hidden',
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
export const SingleWasteCategory = ({
  edit = true,
  rule,
  setMode,

  selectedRuleList,
  key,

  handleAddRule,
  handleRemoveRule,
  setNameMode,
  handleClickOpenDelete
}) => {
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);

  const handleClick = (event) => {
    event.stopPropagation();

    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'transition-popper' : undefined;
  const handleClose = () => {
    setOpen(false);
  };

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
        width={'100%'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        p={'16px 0'}
        borderBottom={'1px solid #E2E2E2'}
        key={rule?.id}
        // onClick={(e) => {
        //   e.stopPropagation();
        //   handleSelectThreshold(threshold);
        // }}
      >
        <Box
          display={'flex'}
          alignItems={'center'}
          gap={'12px'}
          sx={{
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '18.72px',
            height: '40px',
            borderRadius: '40px',
            cursor: 'pointer',
            padding: '8px 17px 8px 20px',
            border: checkifSelected(rule)
              ? (theme) => `1px solid ${theme.palette.success.main}`
              : `1px solid black`,
            color: checkifSelected(rule) ? 'success.main' : 'black'
          }}
          onMouseOver={() => setMouseOver(true)}
          onMouseLeave={() => setMouseOver(open ? true : false)}
        >
          <Typography>{rule?.name}</Typography>
          <Box
            sx={{
              display: mouseOver && edit ? 'flex' : 'none',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <img
              src={hover === 'eye' ? greenEyeSvg : whiteEyeSvg}
              alt="eye"
              onClick={handleClick}
              onMouseOver={() => setHover('eye')}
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
                hover === 'clipboard' ? greenClipboardSvg : whiteClipboardSvg
              }
              alt="eye"
              onMouseOver={() => setHover('clipboard')}
              onMouseLeave={() => setHover('')}
            />
            <img
              src={hover === 'delete' ? greenDustbinSvg : whiteDustbinsSvg}
              alt="dustbin"
              onClick={() => {
                handleClickOpenDelete(rule);
              }}
              onMouseOver={() => setHover('delete')}
              onMouseLeave={() => setHover('')}
            />
          </Box>
        </Box>
        <Box sx={{ width: '330px', overflowX: 'auto' }}>
          <Typography
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <ChevronLeft sx={{ marginRight: '5px' }} />

            <Box
              sx={{
                display: 'inline-block',
                width: '330px',
                overflowX: 'auto'
              }}
            >
              {ruleInfo
                ?.filter((el) => el?.value?.length > 0)
                .map((el) => {
                  return (
                    <span>
                      {el?.value?.length} {el?.label}{' '}
                    </span>
                  );
                })}
            </Box>
            {/* {ruleInfo?.containers?.length > 0 &&
              `${ruleInfo?.containers?.length}  container`}

            {ruleInfo?.container_groups?.length > 0 &&
              ` ${ruleInfo?.containers_groups?.length}  groups`}
            {ruleInfo?.container_sites?.length > 0 &&
              ` ${ruleInfo?.container_sites?.length}  sites `}
            {ruleInfo?.container_regions?.length > 0 &&
              ` ${ruleInfo?.container_regions?.length}  regions `}
            {ruleInfo?.regular_bin_vehicles?.length > 0 &&
              ` ${ruleInfo?.regular_bin_vehicles?.length}  regular bin vehicles `}
            {ruleInfo?.larger_container_vehicles?.length > 0 &&
              ` ${ruleInfo?.larger_container_vehicles?.length}  larger container vechicles `} */}

            <ChevronRight />
          </Typography>
        </Box>

        <Box display={'flex'} gap={'4px'}>
          <IconButton
            sx={{
              border: '1px solid #5E5E5E',
              width: '32px',
              height: '32px'
            }}
            onClick={() => {
              handleAddRule(rule);
            }}
            disabled={checkifSelected(rule)}
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => {
              handleRemoveRule(rule);
            }}
            sx={{
              border: '1px solid #5E5E5E',
              width: '32px',
              height: '32px'
            }}
            disabled={!checkifSelected(rule)}
          >
            <Remove />
          </IconButton>
        </Box>
      </Box>
      {/* Popper */}
      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          id={id}
          open={open}
          anchorEl={anchorEl}
          transition
          placement="bottom"
          style={{
            zIndex: '1800',
            marginLeft: '1rem'
          }}
        >
          {({ TransitionProps }) => (
            <Fade {...TransitionProps} timeout={350}>
              <Box
                sx={{
                  p: 3,
                  bgcolor: 'background.paper',
                  boxShadow: '0px 0px 20px 10px rgba(0, 0, 0, 0.05)',
                  borderRadius: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '1.3rem',
                  maxHeight: '400px',
                  overflowY: 'auto',

                  '&::-webkit-scrollbar': {
                    width: '4px',
                    height: '54px'
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#B5B5C3',
                    borderRadius: '5px'
                  }
                }}
              >
                <Typography sx={{ fontSize: '13px' }}>
                  {translate('View')} {rule?.name}
                </Typography>

                {ruleInfo
                  ?.filter((el) => el?.value?.length > 0)
                  .map((el) => (
                    <Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        {' '}
                        <ChevronLeft />
                        <Typography
                          sx={{ display: 'flex', whiteSpace: 'noWrap' }}
                        >
                          {el?.value?.length} {el?.label}
                        </Typography>
                        <ChevronRight />
                      </Box>

                      <Box>
                        {el?.value?.map((item) => (
                          <Typography
                            sx={{ color: '#A1A5B7', marginLeft: '1rem' }}
                          >
                            {item?.name}
                          </Typography>
                        ))}
                      </Box>
                    </Typography>
                  ))}
              </Box>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>
    </div>
  );
};

export default WasteCategoryList;
