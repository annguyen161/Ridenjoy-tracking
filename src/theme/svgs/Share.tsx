import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
import { scaleH } from '../../ultis/Dimensions'
export const ShareIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24 * scaleH}
    height={24 * scaleH}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      fill={props?.fill || '#000'}
      d="M1.5 8.75v10.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V8.75a.25.25 0 0 0-.25-.25h-2.5a.75.75 0 1 1 0-1.5h2.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 14.25 21H1.75A1.75 1.75 0 0 1 0 19.25V8.75C0 7.784.784 7 1.75 7h2.5a.75.75 0 0 1 0 1.5h-2.5a.25.25 0 0 0-.25.25ZM8.53.22l3.25 3.25a.749.749 0 1 1-1.06 1.06L8.75 2.56v10.69a.75.75 0 1 1-1.5 0V2.56L5.28 4.53a.751.751 0 0 1-1.06-1.06L7.47.22a.75.75 0 0 1 1.06 0Z"
    />
  </Svg>
)
