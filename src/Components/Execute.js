import { Button } from '@mui/material'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { assignWorkplanSave, executeWorkplanSave, saveWorkplanSave } from '../Redux/Action/workplanAction';
import { toast } from 'react-toastify';
import SaveWorkplanModal from '../Components/SaveWorkplan'
import StarSvg from '../assets/images/star.svg'
import { useTranslation } from 'react-i18next';



function Execute({ autoSelect, preSelectedWorkplan, toggleExpand }) {
  const dispatch = useDispatch()
  const { selectedWorkplan, selectedVechile, selectedContainers, vechiles, containers, type, containers_quote, bins_quote, bestRoute, lifts_quote, container_alarm, containerAlarmsOptions,
    is_active,
    assignedVechile,
    drivers,
    vehicles
  } = useSelector(state => state.workplanReducer)

  const [openFavModal, setOpenFavModal] = React.useState(false);

  const {t:translate} = useTranslation()


  const handleClickSaveAndExecute = () => {
    // dispatch(saveWorkplanSave((data) => {
    //   if (is_active && ((is_active === 'driver' && drivers && !!drivers.length) || (is_active === 'vehicle' && vehicles && !!vehicles.length))) {

    //     dispatch(
    //       assignWorkplanSave(
    //         {
    //           drivers: drivers && drivers.map(el => el?.id), assignedVechile: vehicles, id: data?.id,
    //           driver: drivers && !!drivers.length ? drivers[0]?.id : undefined,
    //           vechile: vehicles && !!vehicles.length ? vehicles[0] : undefined,

    //         },
    //         is_active,
    //         () => {
    //           dispatch(executeWorkplanSave(selectedWorkplan?.id ?? data?.id, autoSelect, () => {
    //             toast.success(
    //               'Workplan executed successfully'
    //             )
    //             setOpenFavModal(false)


    //           }))

    //         }
    //       )
    //     );

    //     setOpenFavModal(false)
    //   } else {
    //     dispatch(executeWorkplanSave(selectedWorkplan?.id ?? data?.id, autoSelect, () => {
    //       toast.success(
    //         'Workplan executed successfully'
    //       )
    //       setOpenFavModal(false)


    //     }))

    //   }

    // }))

  }
  const handleExec = () => {
    if ((is_active === 'driver' && drivers && !!drivers.length) || (is_active === 'vehicle' && vehicles && !!vehicles.length)) {

      dispatch(saveWorkplanSave(preSelectedWorkplan ? preSelectedWorkplan : null, (data) => {
        dispatch(executeWorkplanSave(preSelectedWorkplan?.id ?? selectedWorkplan?.id, autoSelect, preSelectedWorkplan, () => {
          toast.success(
            'Workplan executed successfully'
          )
          setOpenFavModal(false)
          if (toggleExpand) {

            toggleExpand()
          }


        }))
      }))
    } else {
      toast.error(is_active === 'driver' ? 'Please choose atleast one driver/vehicle' : 'Please choose atleast one vehicle/driver')
    }

  }


  return (
    <div>
      <SaveWorkplanModal handleSaveWorkplan={handleClickSaveAndExecute} open={openFavModal} setOpen={setOpenFavModal} />
      <Button
        onClick={() => handleExec()}
        disabled={!selectedWorkplan && !preSelectedWorkplan}
        sx={{ borderRadius: '20px' }} startIcon={<img src={StarSvg} />} color='primary' variant='contained'  >{translate('EXECUTE NOW')}</Button>

    </div>
  )
}

export default Execute