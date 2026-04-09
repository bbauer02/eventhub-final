import axios from "axios";
import type { EventDetailModel } from "../domain/event-detail.model";
import type { IEventDetailGateway } from "./interfaces/event-detail-gateway.interface";

export class EventDetailApi implements IEventDetailGateway {
    async getById(id: string): Promise<EventDetailModel.EventDetail> {
        const response = await axios.get(`/api/v1/event/${id}`, {
            withCredentials: true
        });

        if (!response.data.success) {
            throw new Error(response.data.error.message || "Unknown error");
        }

        return response.data.data;
    }

    async join(eventId: string): Promise<void> {
        const response = await axios.post(`/api/v1/event/${eventId}/join`, {}, {
            withCredentials: true
        });

        if (!response.data.success) {
            throw new Error(response.data.error.message || "Unknown error");
        }
    }

    async leave(eventId: string): Promise<void> {
        const response = await axios.delete(`/api/v1/event/${eventId}/leave`, {
            withCredentials: true
        });

        if (!response.data.success) {
            throw new Error(response.data.error.message || "Unknown error");
        }
    }
}
