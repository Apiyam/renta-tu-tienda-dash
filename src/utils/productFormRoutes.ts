export const PRODUCTS_LIST_PATH = '/productos-y-servicios';

export function productNewPath() {
    return `${PRODUCTS_LIST_PATH}/nuevo`;
}

export function productEditPath(id: number) {
    return `${PRODUCTS_LIST_PATH}/editar/${id}`;
}
