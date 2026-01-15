export const deg2rad = (deg: number) => {
  return deg * (Math.PI / 180)
}

export const radToDegrees = (radians: number) => {
  return radians * (180 / Math.PI)
}

export const calculateDistanceRealtime = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371 // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c // Distance in km

  return distance
}

export const calculateDistanceRealtimeInMeter = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371000 // Earth radius in meters

  // Convert latitude and longitude from degrees to radians
  lat1 = deg2rad(lat1)
  lon1 = deg2rad(lon1)
  lat2 = deg2rad(lat2)
  lon2 = deg2rad(lon2)

  // Compute differences
  const dlat = lat2 - lat1
  const dlon = lon2 - lon1

  // Haversine formula
  const a =
    Math.sin(dlat / 2) * Math.sin(dlat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon / 2) * Math.sin(dlon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return distance
}

export const bearingAngle = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const deltaLon = deg2rad(lon2 - lon1)

  const y = Math.sin(deltaLon) * Math.cos(deg2rad(lat2))
  const x =
    Math.cos(deg2rad(lat1)) * Math.sin(deg2rad(lat2)) -
    Math.sin(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.cos(deltaLon)

  let theta = Math.atan2(y, x)

  let bearing = radToDegrees(theta)

  // Đảm bảo góc nằm trong khoảng 0-360 độ
  if (bearing < 0) {
    bearing += 360
  }

  return bearing
}

export const calculateDistance = (
  point1: [number, number],
  point2: [number, number]
) => {
  return Math.sqrt(
    Math.pow(point2[0] - point1[0], 2) + Math.pow(point2[1] - point1[1], 2)
  )
}

// Hàm tính toạ độ của ba điểm nằm giữa hai điểm đã cho
export const calculateIntermediatePoints = (
  point1: [number, number],
  point2: [number, number],
  point3?: [number, number]
) => {
  const m = Math.floor(
    calculateDistanceRealtimeInMeter(
      point1[1],
      point1[0],
      point2[1],
      point2[0]
    ) / 5
  )
  const distance = calculateDistance(point1, point2)
  const interval = distance / (m + 1)

  let intermediatePoints: [number, number][] = []

  const bearing1 = bearingAngle(
    point1?.[1],
    point1?.[0],
    point2?.[1],
    point2?.[0]
  )
  const bearing2 =
    point3 &&
    bearingAngle(
      point2?.[1],
      point2?.[0],
      point3?.[1] as number,
      point3?.[0] as number
    )
  if (bearing1 - 45 > Number(bearing2) || bearing1 + 45 < Number(bearing2)) {
    if (distance > 0.00025) {
      for (let i = 1; i <= m; i++) {
        const ratio = (i * interval) / distance
        const x = (1 - ratio) * point1[0] + ratio * point2[0]
        const y = (1 - ratio) * point1[1] + ratio * point2[1]
        intermediatePoints.push([x, y])
      }
    }
  } else {
    for (let i = 1; i <= m; i++) {
      const ratio = (i * interval) / distance
      const x = (1 - ratio) * point1[0] + ratio * point2[0]
      const y = (1 - ratio) * point1[1] + ratio * point2[1]
      intermediatePoints.push([x, y])
    }
  }
  intermediatePoints.push(point2)

  return intermediatePoints
}

export const calculateAverageSpeed = (
  avgSpeed: number,
  routePassedLength: number,
  speed: number
) => {
  return avgSpeed
    ? (avgSpeed * (routePassedLength - 1) + speed * 3.6) / routePassedLength
    : speed * 3.6
}
