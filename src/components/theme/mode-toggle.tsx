import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {useTheme} from "./hook"
import {useLanguage} from "../language/hook"
import getMsg from "#/lib/lang"

interface ModeToggleProps {
	side?: "top" | "left" | "right" | "bottom" | undefined
}

const ModeToggle = ({ side = "left" }: ModeToggleProps) => {
	const {lang} = useLanguage()
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="w-auto md:w-15">
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="z-50 md:z-auto" side={side}>
        <DropdownMenuItem onClick={() => setTheme("light")}>
					{getMsg("light", lang)} 
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
					{getMsg("dark", lang)}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ModeToggle
