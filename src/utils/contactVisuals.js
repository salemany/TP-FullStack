const COLORES_AVATAR = [
    '#128c7e',
    '#25d366',
    '#34b7f1',
    '#e67e22',
    '#9b59b6',
    '#e74c3c',
    '#16a085',
    '#2c3e50'
]

/*
Devuelve las iniciales de un nombre para mostrarlas dentro del avatar.
Ej: "Maria Lopez" -> "ML"
*/
export function obtenerIniciales(nombre = '') {
    const partes = String(nombre).trim().split(/\s+/).filter(Boolean)

    if (partes.length === 0) {
        return '?'
    }

    return partes
        .slice(0, 2)
        .map((parte) => parte[0])
        .join('')
        .toUpperCase()
}

/*
Elige un color estable para el avatar a partir del nombre del contacto.
Asi el mismo contacto siempre tiene el mismo color.
*/
export function obtenerColorAvatar(nombre = '') {
    let hash = 0

    for (let i = 0; i < nombre.length; i++) {
        hash = (hash * 31 + nombre.charCodeAt(i)) % 100000
    }

    return COLORES_AVATAR[hash % COLORES_AVATAR.length]
}
