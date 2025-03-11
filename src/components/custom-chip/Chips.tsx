import { Chip as ChipMain } from "@mui/material"

interface Props {
  type?: "success" | "error",
  message?: string
}

const Chip:React.FC<Props> = ({
  type = "success",
  message = "APPROVED"
}) => {
  return (
    <ChipMain
      sx={{width:"100%"}}
      // TODO - REWORK AFTER DEMO TO PROPERLY SHOW LABEL (This is done as when the status was changed it ruined the logic in all forms.)
      label={message === "APPROVED" ? "Approved with Comment" : "Revise and Resubmit"}
      color={type === "success" ? "success" : "error"}
    />
  )
}

export default Chip;