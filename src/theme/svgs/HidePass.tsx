import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const HidePass = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 18"
    width={21}
    height={14}
    fill="none"
    {...props}
  >
    <Path
      fill={props?.fill || '#171717'}
      d="M11.17 6 8 9.16V9a3 3 0 0 1 3-3h.17Zm4.3.8-1.55 1.55c.05.21.08.42.08.65a3 3 0 0 1-3 3c-.22 0-.44-.03-.65-.08L8.8 13.47c.67.33 1.41.53 2.2.53a5 5 0 0 0 5-5c0-.79-.2-1.53-.53-2.2ZM21 1.27l-2.28 2.28-.45.45c1.65 1.3 2.95 3 3.73 5-1.73 4.39-6 7.5-11 7.5-1.55 0-3.03-.3-4.38-.84l-.43.42L3.27 19 2 17.73 19.73 0M11 4a5 5 0 0 0-5 5c0 .64.13 1.26.36 1.82l-2.93 2.93C1.93 12.5.73 10.86 0 9c1.73-4.39 6-7.5 11-7.5 1.4 0 2.74.25 4 .7l-2.17 2.15C12.26 4.13 11.65 4 11 4Z"
    />
  </Svg>
)
