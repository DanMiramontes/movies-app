export interface Movie {
    id: number;
    title: string;
    descripcion: string;
    relaseDate: Date;
    rating: number;
    poster: string;
    backdrop: string;

}

export interface CompleteMovie extends Movie {
    genres: string[];
    duration: number;
    budget: number;
    originalTitle: string;
    productionCompanies: string[];

}