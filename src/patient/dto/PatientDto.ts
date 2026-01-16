export class PatientDto{
    readonly name: string;
    readonly visited_purpose: string;
    readonly age: number;
    readonly phone: number;
    readonly given_medicine: string;
    readonly previous_visited: boolean;
}

/* 

{
"name": "Ravi",
"visited_purpose": "Fevar",
"age": 45,
"phone": 9858563392,
"given_medicine": "Medicine1",
"previous_visited": "yes"
}

*/