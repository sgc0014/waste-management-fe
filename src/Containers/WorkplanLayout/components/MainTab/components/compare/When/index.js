import {
  Button,
  IconButton,
  Typography as MuiTypography,
  Paper,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import { translate } from '../../../../../../../helpers/common';
import styles from '../../../../../layout.module.css';
import Calendar from './Calendar';
import Wrapper from '../Wrapper';
import { useDispatch, useSelector } from 'react-redux';
import charger from '../../../../../../../assets/images/charger.svg'
import { compareWorkplan, onSelectWorkplan, resetWorkplanFilter, setWorkplanAllFilter } from '../../../../../../../Redux/Action/workplanAction';


const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '18px'
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'
}));

function When({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange, setStateSelectedRange,
  stateIsFlexible, setStateIsFlexible,
  stateIsDynamicDate, setStateIsDynamicDate,

}) {
  const { selectedWorkplan, isCompareMode } = useSelector(state => state.workplanReducer)
  const dispatch = useDispatch()

  const anchorRef = React.useRef(null);

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();

              setTimeout(() => {
                setActiveTab('when');
              }, 200);
            }}
            position={'relative'}
            sx={{ width: '127px' }}
            className={styles.box}
          >
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
              flexDirection={'row'}
              gap={'5px'}
            >
              <Typography color="black">{translate("When")}</Typography>

              <IconButton
                onClick={() => {
                  if (activeTab === 'when') {
                    if (isCompareMode) {
                      dispatch(setWorkplanAllFilter({
                        isCompareMode: false
                      }))

                    } else {
                      dispatch(onSelectWorkplan(null))

                      dispatch(setWorkplanAllFilter({
                        showWorkplanRoute: false,
                        editWorkplan: null,
                        previewWorkplan: false,
                        isCompareMode: false


                      }))
                      dispatch(resetWorkplanFilter())
                    }
                    setActiveTab(null)
                    toggleExpand()
                  } else {
                    setActiveTab(null)
                    toggleExpand()
                  }

                }}
                sx={{
                  background:
                    'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
                }}
              >
                <img src={charger} alt={'charger'} />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              if (selectedWorkplan) {

                setActiveTab('when');
              }
            }}
            position={'relative'}
            width={'228px'}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === 'when'
            })}
          >
            <Box
              display={'flex'}
              gap={'15px'}
              justifyContent='space-between'
              alignItems={'center'}
            >
              <Box>
                <Typography1 color="black">{translate("Compare")}</Typography1>

                {activeTab === 'when' ? (
                  <Typography2 color="black">{'Date, Period'}</Typography2>
                ) : (
                  <Typography2 color="black">{'Date'}</Typography2>

                )}
              </Box>
              <Box>
                <Button
                  sx={{
                    borderRadius: '40px',
                    background:
                      'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
                  }}
                  variant='contained'
                  onClick={() => {
                    if (activeTab === 'when') {

                      dispatch(setWorkplanAllFilter({
                        isCompareMode: true
                      }))
                      dispatch(compareWorkplan())
                      setActiveTab(null)
                      toggleExpand()
                    } else {
                      setActiveTab(null)

                      toggleExpand()

                    }

                  }}
                >
                  <img src={charger} alt='charger' />
                  <Typography variant={'subtitle1'} sx={{ marginLeft: '6px' }}>
                    Show
                  </Typography>
                </Button>

              </Box>
            </Box>
          </Box>

        )}
      </Box>
      <Wrapper
        placement="bottom"
        expand={expand} activeTab={activeTab} anchorRef={anchorRef} activeValue={'when'}
      >

        <Box
          component={Paper}
          p={'20px'}
          sx={{ borderRadius: '30px' }}
          width={'860px'}
          boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
        >
          <Calendar
            handleReset={handleReset}
            stateSelectedDate={stateSelectedDate}
            setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}

          />

        </Box>
      </Wrapper>
    </div>
  );
}

export default When;
