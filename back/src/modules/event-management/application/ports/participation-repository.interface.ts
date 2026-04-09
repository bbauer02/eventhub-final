export interface IParticipationRepository {
    join(userId: string, eventId: string): Promise<void>;
    leave(userId: string, eventId: string): Promise<void>;
    isParticipant(userId: string, eventId: string): Promise<boolean>;
    countByEvent(eventId: string): Promise<number>;
    findEventsByUser(userId: string): Promise<any[]>;
}
