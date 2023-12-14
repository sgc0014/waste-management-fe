import { Divider } from '@mui/material';
import { Box } from '@mui/system';
import styles from '../../../layout.module.css';
import Container from './Container';
import FilterMap from './FilterMap';
import TruckWeight from './TruckWeight';
import Workplan from './Workplan';

function Filter({
  expand,
  toggleExpand,
  activeTab,
  setActiveTab,
  lastOpenActiveMapTab
}) {
  return (
    <Box
      border={'1px solid #EBEBEB'}
      borderRadius={'40px'}
      bgcolor="#EBEBEB"
      p={'7px'}
      boxShadow={'0 0 0 1px rgb(0 0 0 / 4%), 0 8px 16px rgb(0 0 0 / 15%)'}
      display={'flex'}
      alignItems={'center'}
      gridgap={'22px'}
    >
      <FilterMap
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lastOpenActiveMapTab={lastOpenActiveMapTab}
      />
      <Divider className={styles.divider} />

      <Container
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lastOpenActiveMapTab={lastOpenActiveMapTab}
      />
      <Divider className={styles.divider} />

      <Divider className={styles.divider} />
      <Workplan
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lastOpenActiveMapTab={lastOpenActiveMapTab}
      />
      <Divider className={styles.divider} />

      <TruckWeight
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lastOpenActiveMapTab={lastOpenActiveMapTab}
      />
      <Divider className={styles.divider} />
    </Box>
  );
}

export default Filter;
