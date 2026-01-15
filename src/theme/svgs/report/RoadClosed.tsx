import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
export const RoadClosed = (props: any) => (
  <Svg
    width={71}
    height={71}
    viewBox="0 0 71 71"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 35.45C0.0132547 26.0392 3.76271 17.0187 10.4242 10.3712C17.0857 3.72378 26.1141 -0.00661855 35.525 8.81546e-06C44.9358 0.00663618 53.959 3.74974 60.6111 10.4066C67.2632 17.0634 71 26.0892 71 35.5C71 44.9109 67.2632 53.9366 60.6111 60.5935C53.959 67.2503 44.9358 70.9934 35.525 71C26.1141 71.0066 17.0857 67.2762 10.4242 60.6288C3.76271 53.9813 0.0132547 44.9608 0 35.55V35.45Z"
      fill={props.bgColor || '#653FFF'}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.0071 23.906H48.9931V26.245H21.0071V23.906Z"
      fill="white"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.0071 26.245H23.3361V47.193H21.0061V26.245H21.0071ZM46.6291 26.237H48.9931V47.193H46.6291V26.237Z"
      fill="white"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.0742 28.558H48.9582V30.902H21.0742V28.558ZM23.3362 40.185H46.9692V42.532H23.3362V40.185ZM27.6282 31.955L32.5932 36.92L30.9682 38.544L26.0032 33.579L27.6282 31.955ZM33.6272 31.955L38.5912 36.92L36.9672 38.544L32.0022 33.579L33.6272 31.955ZM39.3132 31.955L44.2782 36.92L42.6532 38.544L37.6892 33.579L39.3132 31.955Z"
      fill="white"
    />
  </Svg>
)
