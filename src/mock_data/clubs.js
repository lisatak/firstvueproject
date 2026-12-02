export class Club {
    constructor(name, description, clubType) {
        this.name = name;
        this.description = description;
        this.clubType = clubType;
    }
}

export const clubs = [
    new Club("Club 1", "First club", "Private"),
    new Club("Club 2", "Second Club", "Public")
]