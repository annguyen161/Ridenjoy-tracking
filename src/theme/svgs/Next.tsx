import * as React from 'react'
import Svg, { SvgProps, G, Path, Mask } from 'react-native-svg'
export const Next = (props: SvgProps) => (
  <Svg
    width={20}
    height={20}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G opacity={1}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.93067 9L6.25105 12.7563C5.91632 13.098 5.91632 13.652 6.25105 13.9937C6.58579 14.3354 7.1285 14.3354 7.46323 13.9937L11.7489 9.61872C12.0837 9.27701 12.0837 8.72299 11.7489 8.38128L7.46323 4.00628C7.1285 3.66457 6.58579 3.66457 6.25105 4.00628C5.91632 4.34799 5.91632 4.90201 6.25105 5.24372L9.93067 9Z"
        fill={props?.fill || '#707070'}
      />
      <Mask
        id="mask0_0_8274"
        style={{
          maskType: 'luminance',
        }}
        maskUnits="userSpaceOnUse"
        x={7}
        y={3}
        width={7}
        height={12}
      >
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11.4307 9L7.75105 12.7563C7.41632 13.098 7.41632 13.652 7.75105 13.9937C8.08579 14.3354 8.6285 14.3354 8.96323 13.9937L13.2489 9.61872C13.5837 9.27701 13.5837 8.72299 13.2489 8.38128L8.96323 4.00628C8.6285 3.66457 8.08579 3.66457 7.75105 4.00628C7.41632 4.34799 7.41632 4.90201 7.75105 5.24372L11.4307 9Z"
          fill="white"
        />
      </Mask>
      <G mask="url(#mask0_0_8274)" />
    </G>
  </Svg>
)
