import { Button } from "@/components/ui/button";
import { Home, Search, Phone, Menu, TrendingUp, Bell, Users } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const NavLinks = ({ mobile = false }) => (
    <>
      <Link to="/">
        <Button 
          variant={location.pathname === "/" ? "default" : "ghost"}
          className={mobile ? "w-full justify-start" : ""}
        >
          <Home className="mr-2 h-4 w-4" />
          Home
        </Button>
      </Link>
      <Link to="/properties">
        <Button 
          variant={location.pathname === "/properties" ? "default" : "ghost"}
          className={mobile ? "w-full justify-start" : ""}
        >
          <Search className="mr-2 h-4 w-4" />
          Properties
        </Button>
      </Link>
      <Link to="/market-analysis">
        <Button 
          variant={location.pathname === "/market-analysis" ? "default" : "ghost"}
          className={mobile ? "w-full justify-start" : ""}
        >
          <TrendingUp className="mr-2 h-4 w-4" />
          Market Analysis
        </Button>
      </Link>
      <Link to="/saved-searches">
        <Button 
          variant={location.pathname === "/saved-searches" ? "default" : "ghost"}
          className={mobile ? "w-full justify-start" : ""}
        >
          <Bell className="mr-2 h-4 w-4" />
          Saved Searches
        </Button>
      </Link>
      <Link to="/agents">
        <Button 
          variant={location.pathname === "/agents" ? "default" : "ghost"}
          className={mobile ? "w-full justify-start" : ""}
        >
          <Users className="mr-2 h-4 w-4" />
          Agents
        </Button>
      </Link>
      <Button 
        variant="ghost"
        className={mobile ? "w-full justify-start" : ""}
      >
        <Phone className="mr-2 h-4 w-4" />
        Contact
      </Button>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Home className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-luxury-gradient bg-clip-text text-transparent">
              Global Estate
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLinks />
          </div>

          {/* Mobile Navigation */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col space-y-4 mt-8">
                <NavLinks mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
