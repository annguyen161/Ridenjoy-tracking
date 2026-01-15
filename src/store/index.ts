import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { persistReducer, persistStore, Storage } from 'redux-persist'
import { MMKV } from 'react-native-mmkv'

import { api } from '../services/api'
import theme from './theme'
import account from './account'
import service from './service'
import cart from './cart'
import network from './network'

const reducers = combineReducers({
  theme,
  [api.reducerPath]: api.reducer,
  account,
  service,
  cart,
  network,
})

const storage = new MMKV()
export const reduxStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value)
    return Promise.resolve(true)
  },
  getItem: (key) => {
    const value = storage.getString(key)
    return Promise.resolve(value)
  },
  removeItem: (key) => {
    storage.delete(key)
    return Promise.resolve()
  },
}

export type RootState = ReturnType<typeof store.getState>

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['account', 'service', 'cart'],
}

const persistedReducer = persistReducer(persistConfig, reducers)

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    const middlewares = getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(api.middleware)

    return middlewares
  },
})

const persistor = persistStore(store)

setupListeners(store.dispatch)

export { store, persistor }
