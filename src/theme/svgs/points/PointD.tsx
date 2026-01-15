import * as React from 'react'
import Svg, { SvgProps, Circle, Path } from 'react-native-svg'
export const PointD = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Circle cx={12} cy={12} r={12} fill="#FF0000" />
    <Path
      fill="#fff"
      d="M11.75 16H9.057V7.273h2.812c.847 0 1.571.174 2.174.524a3.432 3.432 0 0 1 1.385 1.496c.32.647.481 1.423.481 2.326 0 .91-.162 1.692-.486 2.348a3.462 3.462 0 0 1-1.415 1.509c-.619.35-1.372.524-2.258.524Zm-1.636-.938h1.568c.721 0 1.32-.139 1.794-.417a2.573 2.573 0 0 0 1.06-1.189c.234-.514.35-1.127.35-1.837 0-.704-.115-1.31-.345-1.82a2.546 2.546 0 0 0-1.031-1.175c-.457-.276-1.027-.414-1.709-.414h-1.687v6.852Z"
    />
  </Svg>
)
