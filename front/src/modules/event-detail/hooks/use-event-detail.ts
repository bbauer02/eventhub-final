import { useAppDispatch, type AppState } from "@eventhub/store/store";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchEventDetailAction } from "../actions/fetch-event-detail.action";
import { joinEventAction } from "../actions/join-event.action";
import { leaveEventAction } from "../actions/leave-event.action";

export const useEventDetail = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();

    const event = useSelector((state: AppState) => state.eventDetail.data);
    const loading = useSelector((state: AppState) => state.eventDetail.status === "loading");
    const error = useSelector((state: AppState) => state.eventDetail.error);
    const isAuthenticated = useSelector((state: AppState) => state.auth.isAuthenticated);

    useEffect(() => {
        if (id) {
            dispatch(fetchEventDetailAction(id));
        }
    }, [id, dispatch]);

    function join() {
        if (id) dispatch(joinEventAction(id));
    }

    function leave() {
        if (id) dispatch(leaveEventAction(id));
    }

    return {
        event,
        loading,
        error,
        isAuthenticated,
        join,
        leave,
    };
};
