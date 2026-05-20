"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

export interface EditorNavbarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
}: EditorNavbarProps) {
  return (
    <nav className="flex h-14 w-full items-center justify-between border-b bg-background px-4">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-5 w-5 text-foreground" />
          ) : (
            <PanelLeftOpen className="h-5 w-5 text-foreground" />
          )}
        </Button>
      </div>

      <div className="flex items-center justify-center flex-1">
        {/* Center section reserved for future use */}
      </div>

      <div className="flex items-center justify-end w-12">
        {/* Right section empty for now */}
      </div>
    </nav>
  )
}
