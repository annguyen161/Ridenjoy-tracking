import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const Injured = (props: any) => (
  <Svg
    width={28 || props.width}
    height={33 || props.height}
    viewBox="0 0 28 33"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_31_2)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 0C21.732 0 28 6.268 28 14C28 21.732 13.673 32.863 14 32.951C14 32.969 0 21.732 0 14C0 6.268 6.268 0 14 0Z"
        fill="#F74040"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 5H23V23H5V5Z"
        fill="white"
        fillOpacity={0.01}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.168 6.77197H11.832V11.832H6.77197V16.168H11.832V21.228H16.168V16.168H21.228V11.831H16.168V6.77197Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_31_2">
        <Rect width={28} height={32.951} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
