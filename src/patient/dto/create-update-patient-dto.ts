export class CreateUpdatePatientDto{
    readonly name: string;
    readonly visited_purpose: string;
    readonly age: number;
    readonly phone: number;
    readonly given_medicine: string;
    readonly previous_visited: boolean;
}