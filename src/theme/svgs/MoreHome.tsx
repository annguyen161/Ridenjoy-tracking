import * as React from 'react'
import Svg, { SvgProps, Path, G, Rect } from 'react-native-svg'
export const MoreHomeIcon = (props: SvgProps) => (
  <Svg
    id="Layer_1"
    height={24}
    viewBox="0 0 32 32"
    width={24}
    xmlns="http://www.w3.org/2000/svg"
    data-name="Layer 1"
    {...props}
  >
    <G fill="#b6ccc0">
      <Rect height={12} rx={3} width={12} x={3} y={3} />
      <Rect height={12} rx={3} width={12} x={17} y={3} />
      <Rect height={12} rx={3} width={12} x={3} y={17} />
    </G>
    <Path d="m29 23a6 6 0 1 1 -6-6 5.98 5.98 0 0 1 6 6z" fill="#145638" />
    <Path
      d="m15 6v6h-6a3.009 3.009 0 0 1 -3-3v-6h6a3.009 3.009 0 0 1 3 3z"
      fill="#cfe8db"
    />
    <Path
      d="m29 6v6h-6a3.009 3.009 0 0 1 -3-3v-6h6a3.009 3.009 0 0 1 3 3z"
      fill="#cfe8db"
    />
    <Path
      d="m15 20v6h-6a3.009 3.009 0 0 1 -3-3v-6h6a3.009 3.009 0 0 1 3 3z"
      fill="#cfe8db"
    />
    <Path
      d="m29 23a5.98 5.98 0 0 1 -.53 2.47 6 6 0 0 1 -7.94-7.94 6 6 0 0 1 8.47 5.47z"
      fill="#00aa5b"
    />
    <G fill="#121614">
      <Path d="m12 15h-6a3 3 0 0 1 -3-3v-6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3zm-6-10a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6a1 1 0 0 0 -1-1z" />
      <Path d="m26 15h-6a3 3 0 0 1 -3-3v-6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3zm-6-10a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6a1 1 0 0 0 -1-1z" />
      <Path d="m12 29h-6a3 3 0 0 1 -3-3v-6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3zm-6-10a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6a1 1 0 0 0 -1-1z" />
      <Path d="m23 29a5.992 5.992 0 1 1 5.458-3.5 1 1 0 1 1 -1.816-.836 3.99 3.99 0 1 0 -1.98 1.98 1 1 0 0 1 .837 1.816 6.006 6.006 0 0 1 -2.499.54z" />
    </G>
  </Svg>
)
