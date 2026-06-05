export const PRODUCTS_LIST_PATH = '/clientes/productos-y-servicios';

export function productNewPath() {
    return `${PRODUCTS_LIST_PATH}/nuevo`;
}

export function productEditPath(id: number) {
    return `${PRODUCTS_LIST_PATH}/editar/${id}`;
}
