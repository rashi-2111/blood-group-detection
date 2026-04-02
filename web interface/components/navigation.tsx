"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Fingerprint, Menu, Home, TestTube, Info, Phone } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavigationProps {
  showBackButton?: boolean
  backButtonText?: string
  backButtonHref?: string
  actionButton?: {
    text: string
    onClick?: () => void
    href?: string
    icon?: React.ReactNode
  }
  statusBadge?: {
    text: string
    variant?: "default" | "secondary" | "destructive" | "outline"
  }
}

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Start Test", href: "/test", icon: TestTube },
  { name: "About", href: "#about", icon: Info },
  { name: "Contact", href: "#contact", icon: Phone },
]

export function Navigation({
  showBackButton = false,
  backButtonText = "Back",
  backButtonHref = "/",
  actionButton,
  statusBadge,
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            {/* Back Button (Mobile and Desktop) */}
            {showBackButton && (
              <Button variant="ghost" size="sm" asChild className="shrink-0">
                <Link href={backButtonHref}>
                  <span className="sr-only">{backButtonText}</span>
                  <span className="hidden sm:inline">{backButtonText}</span>
                </Link>
              </Button>
            )}

            {/* Brand */}
            <Link href="/" className="flex items-center space-x-2 shrink-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Fingerprint className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground hidden sm:inline">BloodScan Pro</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-muted-foreground hover:text-foreground transition-colors flex items-center space-x-1",
                    isActive && "text-foreground font-medium",
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2">
            {/* Status Badge */}
            {statusBadge && (
              <Badge variant={statusBadge.variant || "secondary"} className="hidden sm:inline-flex">
                {statusBadge.text}
              </Badge>
            )}

            {/* Action Button */}
            {actionButton && (
              <Button size="sm" onClick={actionButton.onClick} asChild={!!actionButton.href}>
                {actionButton.href ? (
                  <Link href={actionButton.href}>
                    {actionButton.icon}
                    <span className="hidden sm:inline ml-2">{actionButton.text}</span>
                  </Link>
                ) : (
                  <>
                    {actionButton.icon}
                    <span className="hidden sm:inline ml-2">{actionButton.text}</span>
                  </>
                )}
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-6">
                  {/* Brand in Mobile */}
                  <div className="flex items-center space-x-2 px-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <Fingerprint className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="text-xl font-bold text-foreground">BloodScan Pro</span>
                  </div>

                  {/* Status Badge in Mobile */}
                  {statusBadge && (
                    <div className="px-2">
                      <Badge variant={statusBadge.variant || "secondary"}>{statusBadge.text}</Badge>
                    </div>
                  )}

                  {/* Navigation Items */}
                  <div className="space-y-2">
                    {navigationItems.map((item) => {
                      const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "flex items-center space-x-3 px-2 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                            isActive && "text-foreground bg-muted font-medium",
                          )}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.name}</span>
                        </Link>
                      )
                    })}
                  </div>

                  {/* Action Button in Mobile */}
                  {actionButton && (
                    <div className="px-2 pt-4 border-t border-border">
                      <Button
                        className="w-full"
                        onClick={() => {
                          actionButton.onClick?.()
                          setIsOpen(false)
                        }}
                        asChild={!!actionButton.href}
                      >
                        {actionButton.href ? (
                          <Link href={actionButton.href}>
                            {actionButton.icon}
                            <span className="ml-2">{actionButton.text}</span>
                          </Link>
                        ) : (
                          <>
                            {actionButton.icon}
                            <span className="ml-2">{actionButton.text}</span>
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
