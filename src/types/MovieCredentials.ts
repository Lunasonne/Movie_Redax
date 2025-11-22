

export interface MovieCredentials {
    title: string;
    genre: string;
    country: string;
    releaseDate: string
}   

// этот интерфейс при создании новых фильмов, то есть это данные, которые вводит пользователь
//  при добавлении фильма без id, потому что id генерируется в редьюсере через uid() при movies/add.
