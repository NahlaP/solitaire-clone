import { Chip as ChipMain } from "@mui/material"

interface Props {
  type?: "success" | "error",
  message?: string
}

const Chip:React.FC<Props> = ({
  type = "success",
  message
}) => {
  return (
    <ChipMain
      sx={{width:"100%"}}
      label={message ? message : "APPROVED"}
      color={type === "success" ? "success" : "error"}
    />
  )
}

export default Chip;