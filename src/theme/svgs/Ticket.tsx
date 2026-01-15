import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const TicketIcon = (props: SvgProps) => (
  <Svg
    width={21}
    height={14}
    viewBox="0 0 21 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_30_8)">
      <Path
        d="M20.656 13.124H0.00100708V8.494C0.0520071 8.5 0.105007 8.504 0.160007 8.504C0.980007 8.504 1.64601 7.75001 1.64601 6.82401C1.64601 5.89701 0.979007 5.144 0.160007 5.144C0.107007 5.144 0.0540071 5.147 0.00100708 5.153V-0.000991821H20.658V5.15601C20.597 5.14744 20.5356 5.14309 20.474 5.14301C19.654 5.14301 18.988 5.897 18.988 6.823C18.988 7.75 19.654 8.50301 20.474 8.50301C20.535 8.50301 20.597 8.49901 20.658 8.49001V13.123L20.656 13.124Z"
        stroke={props?.stroke || '#3DB454'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_30_8">
        <Rect width={20.656} height={13.124} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
