import { Link, Typography } from "@mui/joy";

import { Box } from "@mui/joy";

export default function Footer() {
    return (
        <Box mt={2} bgcolor="#000" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', padding: 2 }}>
            <Typography sx={{ color: 'white' }}>Desarrollado por <Link  sx={{ color: 'yellow' }} href="https://apiyam.com">Apiyam © {new Date().getFullYear()}</Link></Typography>
            <Typography sx={{ color: 'white' }}>Crea tu propia tarjeta de visita <Link sx={{ color: 'yellow' }} href="https://apiyam.com">en este link</Link></Typography>
        </Box>
    )
}
