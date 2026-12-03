
export class Equipamento {

    private _nome: string;
    private _tipo: string;
    private _bonus: number;

    constructor() {
        this._nome = "";
        this._tipo = "";
        this._bonus = 0;
    }

    public get nome(): string {
        return this._nome;
    }

    public get tipo(): string {
        return this._tipo;
    }

    public get bonus(): number {
        return this._bonus;
    }
}
