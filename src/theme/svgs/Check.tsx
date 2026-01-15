import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
type SvgExpansionProps = {
  colorCheck?: string
}
export const Check = (props: SvgProps & SvgExpansionProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 24 24"
    fill="none"
    style={{ marginLeft: 5, marginRight: -5 }}
    {...props}
  >
    <Path
      fill={props?.fill || '#21CEA5'}
      d="m7.562 12.908 6.396-6.396-.708-.708-5.688 5.688-2.85-2.85-.708.708 3.558 3.558ZM9.003 18a8.779 8.779 0 0 1-3.51-.708 9.103 9.103 0 0 1-2.859-1.924 9.072 9.072 0 0 1-1.925-2.856A8.756 8.756 0 0 1 0 9.003c0-1.244.236-2.414.708-3.51a9.103 9.103 0 0 1 1.924-2.859A9.073 9.073 0 0 1 5.488.709 8.756 8.756 0 0 1 8.997 0c1.244 0 2.414.236 3.51.708a9.104 9.104 0 0 1 2.859 1.924 9.073 9.073 0 0 1 1.925 2.856A8.756 8.756 0 0 1 18 8.997a8.779 8.779 0 0 1-.708 3.51 9.104 9.104 0 0 1-1.924 2.859 9.072 9.072 0 0 1-2.856 1.925A8.756 8.756 0 0 1 9.003 18Z"
    />
    <Path
      fill={props?.colorCheck || '#fff'}
      d="m7.562 12.908 6.396-6.396-.708-.708-5.688 5.688-2.85-2.85-.708.708 3.558 3.558Z"
    />
  </Svg>
)
