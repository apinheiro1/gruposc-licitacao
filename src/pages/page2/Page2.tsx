import { Box } from "@mui/material";
import { RouterLink } from "../../compoents/link";

export function Page2() {
  return (
    <div>
      PAGE2 <Box component={RouterLink} href="/page1">TESTAR ROTEAMENTO</Box>
    </div>
  );
}
