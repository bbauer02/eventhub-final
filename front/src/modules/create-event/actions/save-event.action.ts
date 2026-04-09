import type { AppDispatch, AppGetState } from "@eventhub/store/store";
import type { EventModelDomain } from "../domain/model/event-model.domain";
import type { Dependencies } from "@eventhub/store/dependencies";
import { createEventActions } from "../store/create-event.slice";
import { extractErrorMessage } from "@eventhub/shared/error.utils";
import { flashActions } from "@eventhub/modules/base/store/flash-message.slice";

export const saveEventAction = (form: EventModelDomain.Form) => async (
    dispatch: AppDispatch,
    _: AppGetState,
    dependencies: Dependencies
) => {
    try {
        const result = await dependencies.saveEvent.saveEvent(form)
        dispatch(createEventActions.handleSuccessEventCreation(result.id))
        dispatch(flashActions.showFlash({ message: "Événement créé avec succès !", level: "success", ttlMs: 3000 }))
        return true
    } catch (error) {
        dispatch(createEventActions.handleErrorEventCreation(extractErrorMessage(error)))
        dispatch(flashActions.showFlash({ message: extractErrorMessage(error), level: "error", ttlMs: 3000 }))
        return false
    }
}