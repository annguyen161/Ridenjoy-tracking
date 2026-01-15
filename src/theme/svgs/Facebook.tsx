import * as React from 'react'
import Svg, { SvgProps, G, Path } from 'react-native-svg'
export const Facebook = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    viewBox="120 780.95 48 48"
    {...props}
  >
    <G data-name="Facebook">
      <Path
        fill="#3b5998"
        fillRule="evenodd"
        d="M120 804.9a24 24 0 1 1 0 .1z"
        data-name="Oval"
      />
      <G data-name="Icon/Faceboook">
        <Path
          fill="#fff"
          fillRule="evenodd"
          d="M149.333 794.333v4.267H147.2c-.736 0-1.067.864-1.067 1.6v2.667h3.2v4.266h-3.2v8.534h-4.266v-8.534h-3.2v-4.266h3.2V798.6a4.267 4.267 0 0 1 4.266-4.267h3.2Z"
          data-name="Path"
        />
      </G>
    </G>
  </Svg>
)
