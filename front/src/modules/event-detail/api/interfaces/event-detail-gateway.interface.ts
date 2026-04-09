import type { EventDetailModel } from "../../domain/event-detail.model";

export interface IEventDetailGateway {
    getById(id: string): Promise<EventDetailModel.EventDetail>;
    join(eventId: string): Promise<void>;
    leave(eventId: string): Promise<void>;
}
