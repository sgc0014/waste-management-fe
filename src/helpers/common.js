// import { Localization } from '../Components/Localization';
import axios from './../axiosConfig';

export const downloadFileFrom = (baseUrl) => {
    axios.get(baseUrl)
        .then((data) => {
            axios.get(data.data.file)
                .then((response) => {
                    const type = response.headers['content-type']
                    const blob = new Blob([response.data], { type: type, encoding: 'UTF-8' })
                    const link = document.createElement('a')
                    link.href = window.URL.createObjectURL(blob)
                    link.download = `${data?.data?.file_name}.csv`;
                    link.click()
                })
        })
        .catch((error) => {
            console.log(error);
        });
}

// export const translate= (text)=>{
//     return <Localization text={text} />;
// }