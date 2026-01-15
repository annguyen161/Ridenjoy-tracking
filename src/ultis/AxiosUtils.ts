import axios, { AxiosResponse } from 'axios'

type PostAxiosProps = {
  url: string
  data: any
  token: string
  handleSuccess?: (value: AxiosResponse<any, any>) => void
  handleError?: (value: any) => void
}

export const handlePostAxios = ({
  url,
  data,
  token,
  handleSuccess,
  handleError,
}: PostAxiosProps) => {
  axios
    .post(url, data, {
      timeout: 5000,
      headers: {
        'Content-Type': 'multipart/form-data;',
        Authorization: `Bearer ${token}`,
      },
    })
    .then(handleSuccess)
    .catch(handleError)
}
