import { Button } from '@mui/material'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { assignWorkplanSave, executeWorkplanSave, saveWorkplanSave } from '../Redux/Action/workplanAction';
import { toast } from 'react-toastify';
import SaveWorkplanModal from '../Components/SaveWorkplan'
import StarSvg from '../assets/images/star.svg'



function Execute({ autoSelect }) {
  const dispatch = useDispatch()
  const { selectedWorkplan, selectedVechile, selectedContainers, vechiles, containers, type, containers_quote, bins_quote, bestRoute, lifts_quote, container_alarm, containerAlarmsOptions,
    is_active,
    assignedVechile,
    drivers,
    vehicles
  } = useSelector(state => state.workplanReducer)

  const [openFavModal, setOpenFavModal] = React.useState(false);



  const handleClickExecute = () => {
    dispatch(saveWorkplanSave((data) => {
      if (is_active && ((is_active === 'driver' && drivers && !!drivers.length) || (is_active === 'vehicle' && vehicles && !!vehicles.length))) {

        dispatch(
          assignWorkplanSave(
            {
              drivers: drivers && drivers.map(el => el?.id), assignedVechile: vehicles, id: data?.id,
              driver: drivers && !!drivers.length ? drivers[0]?.id : undefined,
              vechile: vehicles && !!vehicles.length ? vehicles[0] : undefined,

            },
            is_active,
            () => {
              dispatch(executeWorkplanSave(selectedWorkplan?.id ?? data?.id, autoSelect, () => {
                toast.success(
                  'Workplan executed successfully'
                )
                setOpenFavModal(false)


              }))

            }
          )
        );

        setOpenFavModal(false)
      } else {
        dispatch(executeWorkplanSave(selectedWorkplan?.id ?? data?.id, autoSelect, () => {
          toast.success(
            'Workplan executed successfully'
          )
          setOpenFavModal(false)


        }))

      }

    }))

  }


  return (
    <div>
      <SaveWorkplanModal handleSaveWorkplan={handleClickExecute} open={openFavModal} setOpen={setOpenFavModal} />

      <Button
        onClick={() => setOpenFavModal('execute')}

        sx={{ borderRadius: '20px' }} startIcon={<img src={StarSvg} />} color='primary' variant='contained'  >Save and Execute Now</Button>

    </div>
  )
}

export default Execute