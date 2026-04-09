import type { AppDispatch, AppGetState } from "@eventhub/store/store";
import type { Dependencies } from "@eventhub/store/dependencies";
import { fetchEventDetailAction } from "./fetch-event-detail.action";
import { extractErrorMessage } from "@eventhub/shared/error.utils";
import { flashActions } from "@eventhub/modules/base/store/flash-message.slice";

export const leaveEventAction = (eventId: string) => async (
    dispatch: AppDispatch,
    _: AppGetState,
    dependencies: Dependencies
) => {
    try {
        await dependencies.eventDetailApi.leave(eventId);
        dispatch(flashActions.showFlash({ message: "Vous avez quitté l'événement", level: "info", ttlMs: 3000 }));
        await dispatch(fetchEventDetailAction(eventId));
    } catch (error) {
        dispatch(flashActions.showFlash({ message: extractErrorMessage(error), level: "error", ttlMs: 3000 }));
    }
};
