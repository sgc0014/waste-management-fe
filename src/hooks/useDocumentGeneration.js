import React from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import JsFileDownloader from 'js-file-downloader';
import { API } from '@/axiosConfig';
import axios1 from "@/axiosConfig.js";


const useDocumentGeneration = (downloadUrl, statusUrl,generateUrl) => {
  const [pendingTask, setPendingTask] = React.useState(null);
  const [pendingProcess, setPendingProcess] = React.useState(false);

  React.useEffect(() => {
    if (pendingTask) {
      toast.info('Please wait, preparing your file..');
      getLinkForPending();
    }
  }, [pendingTask]);



  const generateDoc = async () => {
    try {
      const res = await axios1.post(downloadUrl);
      setPendingTask(res.data);
      setPendingProcess(true);
    } catch (error) {
      toast.error('Failed to generate document.');
    }
  };

  const getLinkForPending = async () => {
    try {
      const status = await axios1.post(`${statusUrl}`,{
        task_id: pendingTask?.task_id
      });
      if (status?.data?.status === 'SUCCESS') {
        setPendingTask(null);
        setPendingProcess(false);
    
      new JsFileDownloader({
        url: API + `reports/download/?file_path=${status?.data?.result}`
      });
      
      } else if (status?.data?.status === 'FAILURE' || status?.data?.status === 'ERROR') {
        setPendingTask(null);
        setPendingProcess(false);
        toast.error('Something went wrong.');
      } else {
        setTimeout(getLinkForPending, 5000);
      }
    } catch (error) {
      setPendingTask(null);
      setPendingProcess(false);
      toast.error('Something went wrong.');
    }
  };

  return { generateDoc, pendingProcess };
};

export default useDocumentGeneration;
