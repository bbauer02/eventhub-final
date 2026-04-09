import type { AppDispatch, AppGetState } from "@eventhub/store/store";
import type { Dependencies } from "@eventhub/store/dependencies";
import { eventDetailActions } from "../store/event-detail.slice";
import { extractErrorMessage } from "@eventhub/shared/error.utils";

export const fetchEventDetailAction = (id: string) => async (
    dispatch: AppDispatch,
    _: AppGetState,
    dependencies: Dependencies
) => {
    try {
        dispatch(eventDetailActions.handleLoading());
        const event = await dependencies.eventDetailApi.getById(id);
        dispatch(eventDetailActions.loaded(event));
    } catch (error) {
        dispatch(eventDetailActions.failed(extractErrorMessage(error)));
    }
};
