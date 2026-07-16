import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, Heart, User, Menu, ChevronRight, Shield, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { categoryGroups, categories } from "@/data/categories";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const promoMessages = [
  "Free express delivery on orders over R1000",
  "Authentic products • Secure checkout • Trusted worldwide",
  "New season arrivals landing weekly",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin } = useAuth();

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }


  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-ink text-primary-foreground/90">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 overflow-hidden px-4 py-2 text-xs font-medium">
          {promoMessages.map((m, i) => (
            <span key={m} className={i > 0 ? "hidden md:inline" : ""}>
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-light border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5">
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto">
                <SheetHeader>
                  <SheetTitle asChild>
                    <div>
                      <Logo />
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {categoryGroups.map((g) => (
                    <div key={g.slug} className="py-2">
                      <p className="px-2 text-xs font-bold uppercase tracking-widest text-primary">{g.name}</p>
                      <div className="mt-1 flex flex-col">
                        {categories
                          .filter((c) => c.group === g.slug)
                          .map((c) => (
                            <Link
                              key={c.slug}
                              to="/category/$slug"
                              params={{ slug: c.slug }}
                              onClick={() => setOpen(false)}
                              className="flex items-center justify-between rounded-md px-2 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-foreground"
                            >
                              {c.name}
                              <ChevronRight className="h-4 w-4 opacity-40" />
                            </Link>
                          ))}
                      </div>
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Logo />

          <nav className="ml-6 hidden items-center gap-1 lg:flex">
            <Link
              to="/shop"
              className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
            >
              Shop All
            </Link>
            {categoryGroups.map((g) => (
              <Link
                key={g.slug}
                to="/shop"
                className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
              >
                {g.name}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Search" className="hidden sm:inline-flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Wishlist" className="hidden sm:inline-flex">
              <Link to="/account">
                <Heart className="h-5 w-5" />
              </Link>
            </Button>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Account">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuItem asChild>
                    <Link to="/account">My account</Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin">
                        <Shield className="mr-2 h-4 w-4" /> Admin dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="ghost" size="icon" aria-label="Sign in">
                <Link to="/auth">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost" size="icon" aria-label="Shopping cart" className="relative">
              <Link to="/cart">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-primary text-[0.6rem] font-bold text-primary-foreground">
                  0
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
