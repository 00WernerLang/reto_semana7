export class Operation {
    constructor({ id, title, type, date }) {
        this.id = id || crypto.randomUUID();
        this.title = title;
        this.type = type;
        this.date = date;
        this.createdAt = new Date().toISOString();
    }

    validate() {
        if (!this.title || !this.type || !this.date) {
            throw new Error('All fields are required');
        }
        return true;
    }

    toJSON() {
        return {
            id: this.id,
            title: this.title,
            type: this.type,
            date: this.date,
            createdAt: this.createdAt
        };
    }
}
