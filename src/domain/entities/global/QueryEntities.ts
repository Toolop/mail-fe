export class QueryEntities {
    constructor(
        public page: number | undefined,
        public limit: number | undefined,
        public search: string | undefined
    ) { }
}