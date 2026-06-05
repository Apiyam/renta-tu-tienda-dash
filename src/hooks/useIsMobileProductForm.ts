import useMediaQuery from '@mui/material/useMediaQuery';

/** Misma ruptura que el layout del panel (md ≈ 900px). */
export function useIsMobileProductForm() {
    return useMediaQuery('(max-width:899px)');
}
