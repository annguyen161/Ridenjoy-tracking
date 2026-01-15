import * as React from 'react'
import Svg, {
  Circle,
  Text,
  TextPath,
  TSpan,
  G,
  SvgProps,
} from 'react-native-svg'

type ImageFrameProps = {
  image: React.ReactElement
  text: string
  color: string
} & SvgProps

export const ImageFrame = (props: ImageFrameProps) => (
  <Svg
    height="300"
    width="300"
    viewBox="0 0 300 300"
    {...props}
    style={{ overflow: 'hidden' }}
  >
    <Circle
      r={150}
      x={150}
      y={150}
      fill={props?.color}
      stroke="none"
      strokeWidth={0}
    />
    <G id="circle">
      <Circle
        r={120}
        x={150}
        y={150}
        fill="#0000"
        stroke="none"
        strokeWidth={0}
        rotation={`-${
          90 +
          (props?.text?.length * 2.98 -
            props?.text?.length * (props?.text?.length > 30 ? 0.09 : 0))
        }`}
      />
      {props?.image}
    </G>
    <Text fontSize="20" fontWeight={700}>
      <Text fill="#fff" fontSize="20">
        <TextPath href="#circle">
          <TSpan dy={-8}>{props?.text?.toUpperCase()}</TSpan>
        </TextPath>
      </Text>
    </Text>
  </Svg>
)
