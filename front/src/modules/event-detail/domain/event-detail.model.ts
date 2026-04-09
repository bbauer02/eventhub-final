export namespace EventDetailModel {
    export type EventDetail = {
        id: string;
        name: string;
        description: string;
        startDate: string;
        endDate: string;
        capacity: number;
        price: number;
        status: string;
        organizer: {
            firstname: string;
            lastname: string;
        };
        participantCount: number;
        isParticipant: boolean;
    };
}
