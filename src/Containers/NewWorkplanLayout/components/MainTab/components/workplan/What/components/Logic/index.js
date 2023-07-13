import { Box } from '@mui/system'
import { useState } from 'react'

import { Divider, IconButton, Typography as MuiTypography, Typography, styled } from '@mui/material'
import CollapseList from './CollapseList'
import { Add, MoreVert, Remove } from '@mui/icons-material'
import CustomSlider from '../Threshold/CustomSlider'
import { ListItem } from '../ListItem'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black',
  whiteSpace: 'nowrap'
}))
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '13px',
  fontWeight: 400,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const Logic = ({
  handleReset,
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy
}) => {
  const [enableTab, setEnableTab] = useState(null);


  const handleSetTab = (value) => {
    setEnableTab(value);
  };


  const handleAdd = value => {

  }
  const handleRemove = value => {

  }


  return (
    <Box pr={'12px'}>
      <Box display={'flex'} flexDirection={'column'}>
        {enableTab === null && <ListItem handleAdd={handleAdd} handleRemove={handleRemove} label={'Fastest Route'} name={'Best Route'} value={true} />
        }
        <CollapseList
          displaySelectedValue
          selectedData={[]}
          handleAddData={(data) => {

          }
          }
          handleRemoveData={(data) => {

          }
          }
          enableTab={enableTab}
          handleReset={handleReset}
          title={'Limitation'}
          handleSetTab={handleSetTab}
          activeTab={'Limitation'}
          handleAddParentData={() => { }}
          handleRemoveParentData={() => { }}
          parentSelected={true}
          showSelected={true}
          disableMainTab={true}
          customValue={true}
        >
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Box
              display={'flex'} alignItems={'center'} gap={'5px'}>
              <Typography3>Time (Hr)</Typography3>
              <Box
                justifyContent={'space-between'}
                width={'100%'}
                display={'flex'}
                gap={'4px'}
                alignItems={'center'}
              >
                <Box
                  width={'100%'}
                  display={'flex'}
                  gap={'4px'}
                  alignItems={'center'}
                >
                  <IconButton
                    onClick={() => { }}
                    sx={{
                      border: '1px solid #5E5E5E',
                      width: '32px',
                      height: '32px'
                    }}
                  >
                    <Add />
                  </IconButton>
                  <IconButton
                    onClick={() => { }}
                    sx={{
                      border: '1px solid #5E5E5E',
                      width: '32px',
                      height: '32px'
                    }}
                  >
                    <Remove />
                  </IconButton>
                </Box>
                <CustomSlider hideMin />
              </Box>
            </Box>
          </Box>
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Box display={'flex'} alignItems={'center'} gap={'5px'}>
              <Typography3>Truck Weight(Tn)</Typography3>
              <Box
                justifyContent={'space-between'}
                width={'100%'}
                display={'flex'}
                gap={'4px'}
                alignItems={'center'}
              >
                <IconButton
                  onClick={() => { }}
                  sx={{
                    border: '1px solid #5E5E5E',
                    width: '32px',
                    height: '32px'
                  }}
                >
                  <Add />
                </IconButton>
                <IconButton
                  onClick={() => { }}
                  sx={{
                    border: '1px solid #5E5E5E',
                    width: '32px',
                    height: '32px'
                  }}
                >
                  <Remove />
                </IconButton>
                <CustomSlider hideMin />
              </Box>
            </Box>
          </Box>
        </CollapseList>
        <Priority enableTab={enableTab} handleSetTab={handleSetTab} />
        <ManagedRoute enableTab={enableTab} handleSetTab={handleSetTab} />
      </Box>
    </Box>
  )
}

export const Priority = ({
  enableTab,
  handleReset,
  handleSetTab,
}) => {
  return (
    <Box >
      <CollapseList
        displaySelectedValue
        selectedData={[]}
        handleAddData={(data) => {

        }
        }
        handleRemoveData={(data) => {

        }
        }
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Collection Reason'}
        handleSetTab={handleSetTab}
        activeTab={'Collection Reason'}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={true}
        showSelected={true}
        disableMainTab={true}
        customValue={true}
      >
        <Box display={'flex'} gap={'11px'} alignItems={'center'} >
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >High Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Medium Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Moderate Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Low Priority</Typography>
          </Box>

        </Box>
        <Box mt={'20px'} display={'flex'} gap={'11px'} alignItems={'center'} >
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Full</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Must</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Offline</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Since Last Pickup</Typography>
              </Box>

            </Box>
          </Box>


        </Box>
        <Box pb={'11px'} mt={'30px'}>
          <Typography3>Container Fullness</Typography3>
        </Box>
        <Divider />
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Box display={'flex'} alignItems={'center'} gap={'5px'}>
            <Typography3>Above %</Typography3>
            <Box
              justifyContent={'space-between'}
              width={'100%'}
              display={'flex'}
              gap={'4px'}
              alignItems={'center'}
              ml={'100px'}
            >
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Box display={'flex'} alignItems={'center'} gap={'5px'}>
            <Typography3>Above KG/Ton</Typography3>
            <Box
              justifyContent={'space-between'}
              width={'100%'}
              display={'flex'}
              gap={'4px'}
              alignItems={'center'}
              ml={'54px'}
            >
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Divider />

      </CollapseList>


    </Box>
  )
}
export const ManagedRoute = ({
  enableTab,
  handleReset,
  handleSetTab,
}) => {
  return (
    <Box pb={'50px'}>
      <CollapseList
        displaySelectedValue
        selectedData={[]}
        handleAddData={(data) => {

        }
        }
        handleRemoveData={(data) => {

        }
        }
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Managed Route'}
        handleSetTab={handleSetTab}
        activeTab={'Managed Route'}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={true}
        showSelected={true}
        disableMainTab={true}
        customValue={true}
      >
        <Box display={'flex'} gap={'11px'} alignItems={'center'} >
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >High Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Medium Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Moderate Priority</Typography>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px dotted #CECCDBB2'} borderRadius={'10px'}>

            </Box>
            <Typography sx={{ color: '#CECCDBB2', }} >Low Priority</Typography>
          </Box>

        </Box>
        <Box mt={'20px'} display={'flex'} gap={'11px'} alignItems={'center'} >
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Full</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Must</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Offline</Typography>
              </Box>

            </Box>
          </Box>
          <Box textAlign={'center'} display={'flex'} flexDirection={'column'}>

            <Box width={'160px'} height={'51px'} border={'1px solid #0F91D2B2'} borderRadius={'10px'}>
              <Box display={'flex'} alignItems={'center'} height={'100%'} >
                <MoreVert sx={{ fill: '#0F91D2' }} />
                <Typography fontSize={'10px'} sx={{ color: '#0F91D2', flex: 1 }} >Since Last Pickup</Typography>
              </Box>

            </Box>
          </Box>


        </Box>
        <Box pb={'11px'} mt={'30px'}>
          <Typography3>Container Fullness</Typography3>
        </Box>
        <Divider />
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Box display={'flex'} alignItems={'center'} gap={'5px'}>
            <Typography3>Above %</Typography3>
            <Box
              justifyContent={'space-between'}
              width={'100%'}
              display={'flex'}
              gap={'4px'}
              alignItems={'center'}
              ml={'100px'}
            >
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Box display={'flex'} alignItems={'center'} gap={'5px'}>
            <Typography3>Above KG/Ton</Typography3>
            <Box
              justifyContent={'space-between'}
              width={'100%'}
              display={'flex'}
              gap={'4px'}
              alignItems={'center'}
              ml={'54px'}
            >
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => { }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Divider />

      </CollapseList>


    </Box>
  )
}

export default Logic