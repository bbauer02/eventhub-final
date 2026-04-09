import axios from "axios";
import type { EventListModel } from "../domain/event-list.model";
import type { IListEventsGateway } from "./list-events.api.interface";

export class ListEventsApi implements IListEventsGateway {
    async list(): Promise<EventListModel.EventItem[]> {
        try {
            const response = await axios.get("/api/v1/event")

            if(!response.data.success) {
                throw new Error(response.data.error.message || 'Unknown error from backend')
            }

            return response.data.data.map((event: any) => ({
                id: event.id,
                name: event.name,
                description: event.description,
                dates: {
                    start: new Date(event.startDate),
                    end: new Date(event.endDate),
                },
                capacity: event.capacity,
                price: event.price,
                status: event.status,
            }))
        } catch (error) {
            if(axios.isAxiosError(error)) {
                const msg = error.response?.data?.error?.message || error.message;
                throw new Error(msg)
            }
            throw error
        }
    }
}