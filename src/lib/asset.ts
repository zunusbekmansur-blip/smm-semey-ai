/** Путь к файлу из public с учётом подпапки, если сайт лежит не в корне домена */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
