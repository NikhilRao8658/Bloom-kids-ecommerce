// Single shared Lenis instance so modals/drawers can pause smooth scrolling.
let instance = null
export const setLenis = (l) => { instance = l }
export const getLenis = () => instance
