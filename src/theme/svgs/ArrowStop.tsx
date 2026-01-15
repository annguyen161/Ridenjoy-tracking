import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const ArrowStop = (props: any) => {
  return (
    <Svg
      width={13}
      height={13}
      viewBox="0 0 13 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_16_3)">
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 6.45024C0.0132275 4.73072 0.706769 3.08589 1.92969 1.877C3.15261 0.668113 4.80485 -0.00656563 6.52441 4.81706e-05C8.24398 0.00666197 9.89091 0.693898 11.1045 1.91216C12.3181 3.13042 13 4.78047 13 6.50005C13 8.21962 12.3181 9.8687 11.1045 11.087C9.89091 12.3052 8.24398 12.9934 6.52441 13C4.80485 13.0067 3.15261 12.331 1.92969 11.1221C0.706769 9.91323 0.0132275 8.26938 0 6.54985V6.45024Z"
          fill={props.fill || 'black'}
        />
        <Path
          d="M5.22949 4.00879L7.77051 6.5498L5.22949 9.09082"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_16_3">
          <Rect width={13} height={13} fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}
