import { Backdrop } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';

export default function Loader() {
  return (
    <Backdrop  
      sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={true}
      onClick={() => {

      }}
    >
      <CircularProgress />
    </Backdrop>
  );
}