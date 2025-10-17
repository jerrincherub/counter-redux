import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: 0,
    history: [],
};

const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.history.push(state.value);
            state.value =state.value+ 1;
        },
        decrement: (state) => {
            if (state.value > 0) {
                state.history.push(state.value);
                state.value =state.value- 1;
            }
        },
        reset: (state) => {
            state.history.push(state.value);
            state.value = 0;
        },
        clearHistory: (state) => {
            state.history = [];
        },
    },
});

export const { increment, decrement, reset, clearHistory } = counterSlice.actions;

export default counterSlice.reducer;
