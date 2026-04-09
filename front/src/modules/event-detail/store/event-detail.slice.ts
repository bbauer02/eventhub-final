import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EventDetailModel } from "../domain/event-detail.model";

export type EventDetailState = {
    status: "idle" | "loading" | "loaded" | "error";
    error: string | null;
    data: EventDetailModel.EventDetail | null;
};

const initialState: EventDetailState = {
    status: "idle",
    error: null,
    data: null,
};

export const eventDetailSlice = createSlice({
    name: "eventDetail",
    initialState,
    reducers: {
        handleLoading: (state) => {
            state.status = "loading";
            state.error = null;
        },
        loaded: (state, action: PayloadAction<EventDetailModel.EventDetail>) => {
            state.status = "loaded";
            state.data = action.payload;
        },
        failed: (state, action: PayloadAction<string>) => {
            state.status = "error";
            state.error = action.payload;
        },
    },
});

export const eventDetailActions = eventDetailSlice.actions;
export const eventDetailReducer = eventDetailSlice.reducer;
