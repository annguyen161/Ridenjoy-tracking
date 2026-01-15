import AsyncStorage from '@react-native-async-storage/async-storage'
import { ProgressEvent } from '../screens/Event/CollectPointScreen'
import { SaveRideProcessType } from '../../@types/type'

export const accessTokenKey = 'accessTokenKey'
export const challengesKey = 'challengesKey'
export const formatTimeChallengeKey = 'formatTimeChallengeKey'
export const formatTimeKey = 'formatTimeKey'
export const timeRideKey = 'timeRideKey'
export const rideProcess = 'rideProcess'

type StoreChallengeRideType = {
  mode: string
  routePassed: [number, number][]
} & Partial<ProgressEvent>

export const storeAccessTokenKey = async (accessToken: string) => {
  await AsyncStorage.setItem(accessTokenKey, accessToken)
}

export const getAccessTokenKey = async () => {
  try {
    const accessToken = await AsyncStorage.getItem(accessTokenKey)
    return accessToken
  } catch (e) {
    // error reading value
  }
}

export const removeAccessTokenKey = async () => {
  try {
    const accessToken = await AsyncStorage.removeItem(accessTokenKey)
    return accessToken
  } catch (e) {
    // error reading value
  }
}

export const storeChallengesRide = async (event: StoreChallengeRideType) => {
  await AsyncStorage.setItem(challengesKey, JSON.stringify(event))
}

export const getChallengesRide = async () => {
  return await AsyncStorage.getItem(challengesKey)
}

export const removeChallengesRide = async () => {
  try {
    await AsyncStorage.removeItem(challengesKey)
  } catch (e) {
    // error reading value
  }
}

export const storeFormatTimeChallenge = async (time: string) => {
  await AsyncStorage.setItem(formatTimeChallengeKey, JSON.stringify(time))
}

export const getFormatTimeChallenge = async () => {
  return await AsyncStorage.getItem(formatTimeChallengeKey)
}

export const removeFormatTimeChallenge = async () => {
  try {
    await AsyncStorage.removeItem(formatTimeChallengeKey)
  } catch (e) {
    // error reading value
  }
}

export const storeFormatTimeRide = async (time: string) => {
  await AsyncStorage.setItem(formatTimeKey, JSON.stringify(time))
}

export const getFormatTimeRide = async () => {
  return await AsyncStorage.getItem(formatTimeKey)
}

export const removeFormatTimeRide = async () => {
  try {
    await AsyncStorage.removeItem(formatTimeKey)
  } catch (e) {
    // error reading value
  }
}

export const storeRideProcess = async (process: SaveRideProcessType) => {
  await AsyncStorage.setItem(rideProcess, JSON.stringify(process))
}

export const getRideProcess = async () => {
  return await AsyncStorage.getItem(rideProcess)
}

export const removeRideProcess = async () => {
  try {
    await AsyncStorage.removeItem(rideProcess)
  } catch (e) {
    // error reading value
  }
}

export const storeTimeRide = async (time: string) => {
  await AsyncStorage.setItem(timeRideKey, time)
}

export const getTimeRide = async () => {
  return await AsyncStorage.getItem(timeRideKey)
}

export const removeTimeRide = async () => {
  try {
    await AsyncStorage.removeItem(timeRideKey)
  } catch (e) {
    // error reading value
  }
}

export const getItemFromStorage = async <T>(key: string): Promise<T | null> => {
  try {
    const value = await AsyncStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch (e) {
    return null
  }
}

export const setItemToStorage = async <T>(
  key: string,
  value: T
): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value))
  } catch (e) {}
}

export const removeItemFromStorage = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key)
  } catch (e) {}
}
