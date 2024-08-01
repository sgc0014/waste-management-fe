import {
  Button,
  Chip,
  Divider,
  MenuItem,
  Typography as MuiTypography,
  Select,
  TextField,
  Typography,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import { useEffect, useState } from 'react';

import { Done, Edit, KeyboardArrowDown } from '@mui/icons-material';
import successSvg from '../../../../../../../../../assets/images/success.svg';
import greenSuccessSvg from '../../../../../../../../../assets/images/greenSuccess.svg';
import errorSvg from '../../../../../../../../../assets/images/error.svg';
import Rule from './Rule/index';
import { translate } from '@/helpers/common';
import { BackButton, ContainedButton } from '@/Components/Buttons';
import { useDispatch, useSelector } from 'react-redux';
import {
  saveWorkplanRuleSave,
  setWorkplanAllFilter
} from '@/Redux/Action/workplanAction';
import { toast } from 'react-toastify';

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  size: 'small',

  maxWidth: '300px',
  width: 'max-content',
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',

  '& .css-1t8l2tu-MuiInputBase-input-MuiOutlinedInput-input': {
    padding: '7px 10px'
  },

  '&:hover': {
    border: 'none',
    outline: 'none'
  }
}));
const WasteCategoryCreate = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
  setMode,
  nameMode,
  setNameMode,
  setActiveTab
}) => {
  const dispatch = useDispatch();
  const {
    newRule,

    ruleLoading,
    ruleList
  } = useSelector((state) => state.workplanReducer);

  const { name } = newRule;

  const [modeRule, setModeRule] = useState('');

  const [enableTab, setEnableTab] = useState(null);
  const [enteredName, setEnteredName] = useState(name);

  const handleNameChange = () => {};

  useEffect(() => {
    dispatch(
      setWorkplanAllFilter({
        newRule: {
          ...newRule,
          name:
            enteredName?.length > 1
              ? enteredName
              : `Waste Category ${ruleList?.length + 1}`
        }
      })
    );
  }, [enteredName]);

  const handleSaveRule = () => {
    if (
      (newRule?.containers && !!newRule?.containers.length) ||
      (newRule?.container_groups && !!newRule?.container_groups.length) ||
      (newRule?.container_sites && !!newRule?.container_sites.length) ||
      (newRule?.container_regions && !!newRule?.container_regions.length)
    ) {
      dispatch(
        saveWorkplanRuleSave(() => {
          setMode('list');
        })
      );
    } else {
      toast.error('Please select atleast one value.');
    }
  };
  return (
    <Box>
      <Box sx={{ overflowY: 'auto', height: '400px', paddingRight: '10px' }}>
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Box
            display={'inline-flex'}
            alignItems={'center'}
            gap={'10px'}
            padding={'1rem'}
          >
            <Typography
              onClick={() => setMode('list')}
              sx={{ cursor: 'pointer' }}
            >
              {'<'}
            </Typography>

            {console.log('namemode', nameMode)}

            <Box display={'inline-flex'} alignItems={'center'} gap={'5px'}>
              {nameMode === 'view' ? (
                <Typography fontSize={'15px'} fontWeight={500}>
                  {enteredName?.length > 1
                    ? enteredName
                    : `Waste Category ${ruleList?.length + 1}`}
                </Typography>
              ) : nameMode === 'edit' ? (
                <StyledTextField
                  placeholder="Set Waste Category Here"
                  value={enteredName}
                  onChange={(e) => setEnteredName(e.target.value)}
                  sx={{
                    '& fieldset': { border: 'none' }
                  }}
                  disableUnderline={false}
                />
              ) : (
                <Typography
                  fontSize={'15px'}
                  backgroundColor={'#E3E6E9'}
                  padding={'5px 10px'}
                  borderRadius={'7px'}
                >
                  {name}
                </Typography>
              )}

              {nameMode === 'view' || nameMode === 'saved' ? (
                <Edit
                  fontSize="small"
                  onClick={() => setNameMode('edit')}
                  style={{ cursor: 'pointer' }}
                />
              ) : (
                <Box>
                  <img
                    src={name ? greenSuccessSvg : successSvg}
                    alt="success"
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setNameMode('saved');
                      handleNameChange();
                    }}
                  />
                  <img
                    src={errorSvg}
                    alt="error"
                    onClick={() => setEnteredName('')}
                    style={{ cursor: 'pointer' }}
                  />
                </Box>
              )}
            </Box>
          </Box>
        </Box>

        <Box>
          <Divider />
          <Rule
            handleReset={handleReset}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
            mode={modeRule}
            setMode={setModeRule}
            enableTab={enableTab}
            setEnableTab={setEnableTab}
          />
        </Box>
      </Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        marginTop={'1rem'}
      >
        <BackButton
          onClick={() => {
            console.log('modeRule', modeRule, 'enableTab', enableTab);
            dispatch(
              setWorkplanAllFilter({
                newRule: {
                  name: ''
                }
              })
            );
            setMode('list');
            // if (newRule) {
            //   setActiveTab("when");
            //   if (enableTab !== null) {
            //     setEnableTab(null);

            //   } else {
            //     dispatch(
            //       setWorkplanAllFilter({
            //         newRule: {
            //           name: "",
            //         },
            //       })
            //     );
            //   }
            // } else {
            //   setMode("list");
            // }
          }}
        />

        <ContainedButton
          disabled={ruleLoading}
          showIcon={false}
          bgColor="#A1A5B7"
          onClick={() => {
            handleSaveRule();
          }}
        >
          {translate('Save')}
        </ContainedButton>
      </Box>
    </Box>
  );
};

export const TypeButton = ({
  active,
  title,
  onClick,
  first = false,
  last = false,
  getColor
}) => {
  return (
    <Box
      onClick={onClick}
      border={active ? `1px solid ${getColor}` : '1px solid #00000024'}
      boxShadow={active ? '0px 2px 8px 0px #00000080' : undefined}
      sx={{
        borderRadius: first
          ? '12px 0px 0px 12px'
          : last
          ? '0px 12px 12px 0px'
          : undefined,
        cursor: 'pointer'
      }}
      bgcolor={active ? getColor : undefined}
      width={'111px'}
      height={'58px'}
      display={'flex'}
      justifyContent={'center'}
      alignItems={'center'}
      p={'11px'}
      textAlign={'center'}
    >
      <Typography
        sx={{
          color: active ? '#fff' : '#222222B2',
          fontWeight: active ? '600' : '400',
          fontSize: active ? '13px' : '14px'
        }}
      >
        {title ?? 'Full'}
      </Typography>
    </Box>
  );
};

export default WasteCategoryCreate;
