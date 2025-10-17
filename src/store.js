import counterReducer from './counterslice'
import { configureStore } from '@reduxjs/toolkit'
const store=configureStore(
    {
        reducer:{
            counter:counterReducer}
    }
)
export default store;