import { useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  BookOpen,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
  Archive,
  MoreHorizontal,
  ArrowRight,
  Trophy,
  UserCircle,
  CreditCard,
  Bell,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = useMemo(() => [
    {
      name: "My Twin",
      href: "/train-your-twin-app",
      icon: User,
      current: location.pathname === "/train-your-twin-app",
    },
    {
      name: "Milestones",
      href: "/train-your-twin-app/milestones",
      icon: Trophy,
      current: location.pathname === "/train-your-twin-app/milestones",
    },
    {
      name: "Daily Tasks",
      href: "/train-your-twin-app/tasks",
      icon: Calendar,
      current: location.pathname === "/train-your-twin-app/tasks",
    },
    {
      name: "Twin Courses",
      href: "/train-your-twin-app/courses",
      icon: GraduationCap,
      current: location.pathname === "/train-your-twin-app/courses",
      locked: false,
    },
    {
      name: "Volumes",
      href: "/train-your-twin-app/volumes",
      icon: Archive,
      current: location.pathname === "/train-your-twin-app/volumes",
    },
    {
      name: "Settings",
      href: "/train-your-twin-app/settings",
      icon: Settings,
      current: location.pathname === "/train-your-twin-app/settings",
    },
    {
      name: "Analytics",
      href: "/train-your-twin-app/analytics",
      icon: BarChart3,
      current: location.pathname === "/train-your-twin-app/analytics",
    },
  ], [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-md">
        <div className="header-container mx-auto px-2 sm:px-3 lg:px-6 xl:px-8">
          <div className="flex h-16 sm:h-18 lg:h-20 xl:h-24 items-center justify-between gap-4 lg:gap-8">
            {/* Logo */}
            <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-6 xl:space-x-8">
              <Link
                to="/"
                className="flex items-center hover:opacity-80 transition-opacity duration-150"
              >
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F4a7a6514fd9745e39ed72bb4e2406e93%2Fc431444156984e9699826882fee07f4a?format=webp&width=800"
                  alt="Anansi AI"
                  className="responsive-logo header-logo h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 xl:h-20 xl:w-20 2xl:h-24 2xl:w-24"
                />
              </Link>

            </div>

            {/* Navigation Section */}
            <div className="flex-1 flex justify-center max-w-4xl mx-auto px-2">
              {/* Desktop Navigation */}
              <nav className="hidden lg:flex space-x-0.5 2xl:space-x-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`
                        flex items-center space-x-1.5 2xl:space-x-2 px-2.5 lg:px-3 2xl:px-4 py-2.5 rounded-lg text-sm 2xl:text-base font-medium group font-poppins min-h-[42px] touch-manipulation
                        ${
                          item.current
                            ? "bg-blue-500 text-white"
                            : item.locked
                              ? "text-foreground/80 cursor-not-allowed"
                              : "text-foreground hover:bg-gray-100"
                        }
                      `}
                      onClick={(e) => {
                        if (item.locked) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Icon
                        className={`h-4 w-4 2xl:h-5 2xl:w-5 ${item.locked ? "opacity-50" : ""} flex-shrink-0`}
                      />
                      <span
                        className={`${item.locked ? "opacity-50" : ""} whitespace-nowrap text-sm 2xl:text-base font-medium`}
                      >
                        {item.name === "Twin Courses" ? "Courses" : item.name}
                      </span>
                      {item.locked && (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground/30 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                        </div>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Tablet Navigation - Enhanced Horizontal Scroll */}
              <nav
                className="hidden md:flex lg:hidden overflow-x-auto scrollbar-hide pb-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <div className="flex space-x-1 min-w-max px-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={`
                          flex flex-col items-center px-3 py-2.5 rounded-xl text-sm font-medium min-w-[4.5rem] font-poppins touch-manipulation min-h-[60px]
                          ${
                            item.current
                              ? "bg-blue-500 text-white"
                              : item.locked
                                ? "text-foreground/80 cursor-not-allowed"
                                : "text-foreground hover:bg-gray-100"
                          }
                        `}
                        onClick={(e) => {
                          if (item.locked) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <Icon
                          className={`h-5 w-5 ${item.locked ? "opacity-50" : ""} mb-1.5`}
                        />
                        <span
                          className={`${item.locked ? "opacity-50" : ""} text-center leading-tight text-xs font-medium`}
                        >
                          {item.name === "Twin Courses"
                            ? "Courses"
                            : item.name === "Daily Tasks"
                              ? "Tasks"
                              : item.name}
                        </span>
                        {item.locked && (
                          <div className="w-2 h-2 rounded-full border border-muted-foreground/30 flex items-center justify-center mt-1">
                            <div className="w-0.5 h-0.5 rounded-full bg-muted-foreground/30" />
                          </div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-6">
              {/* Twin Status */}
              <div className="hidden lg:flex items-center space-x-3 bg-gradient-to-r from-neural-blue/12 to-electric-teal/12 px-3 py-2 rounded-lg border border-gradient-to-r border-from-ai-accent/40 border-to-cyber-blue/40 shadow-md backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-electric-teal to-cyber-blue flex items-center justify-center shadow-md ring-2 ring-white/20">
                  <User className="h-3 w-3 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    My Twin
                  </p>
                  <p className="text-sm text-foreground">
                    {user?.completedAutobiography ? "Ready" : "Learning"}
                  </p>
                </div>
              </div>

              {/* Enhanced User Menu */}
              <div className="flex items-center space-x-2 lg:space-x-3">
                <div className="hidden sm:block text-sm lg:text-base text-foreground font-semibold font-poppins">
                  {user?.name}
                </div>
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-electric-teal to-neural-blue flex items-center justify-center text-white font-bold text-sm lg:text-base shadow-lg ring-2 ring-ai-accent/30 cursor-pointer">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2.5 lg:p-3 rounded-xl min-h-[40px] min-w-[40px] lg:min-h-[44px] lg:min-w-[44px] touch-manipulation"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4 lg:h-5 lg:w-5" />
                </Button>
              </div>

              {/* Enhanced Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden relative p-3 min-h-[44px] min-w-[44px] rounded-xl hover:bg-gray-100 touch-manipulation"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5 text-foreground" />
                ) : (
                  <Menu className="h-5 w-5 text-foreground" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white shadow-lg">
            <div className="px-4 py-3 space-y-2 max-h-[70vh] overflow-y-auto">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`
                      flex items-center space-x-4 px-4 py-4 rounded-xl text-base font-medium touch-manipulation min-h-[60px] font-poppins
                      ${
                        item.current
                          ? "bg-blue-500 text-white"
                          : item.locked
                            ? "text-foreground/80 cursor-not-allowed bg-gray-100"
                            : "text-foreground hover:bg-gray-100"
                      }
                    `}
                    onClick={(e) => {
                      if (item.locked) {
                        e.preventDefault();
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                  >
                    <div
                      className={`p-3 rounded-xl ${
                        item.current
                          ? "bg-white/20"
                          : item.locked
                            ? "bg-gray-200"
                            : "bg-gray-100"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 ${item.locked ? "opacity-50" : item.current ? "text-white" : "text-blue-500"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <span
                        className={`${item.locked ? "opacity-50" : ""} font-semibold`}
                      >
                        {item.name}
                      </span>
                      {item.name === "My Twin" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Your AI assistant
                        </p>
                      )}
                      {item.name === "Daily Tasks" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Training activities
                        </p>
                      )}
                      {item.name === "Twin Courses" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Skill development
                        </p>
                      )}
                    </div>
                    {item.locked && (
                      <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                      </div>
                    )}
                    {!item.locked && !item.current && (
                      <ArrowRight className="h-4 w-4 text-foreground/80" />
                    )}
                  </Link>
                );
              })}

              {/* Mobile user actions */}
              <div className="pt-3 border-t border-border/50 mt-3">
                <Link
                  to="/"
                  className="flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-gray-100 touch-manipulation min-h-[48px]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="p-2 rounded-lg bg-muted/30">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold">Back to AnansiAI</span>
                    <p className="text-xs opacity-70 mt-0.5">Marketing site</p>
                  </div>
                  <ArrowRight className="h-3 w-3 text-foreground/80" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 min-h-0 bg-gradient-to-br from-neural-blue/6 via-electric-teal/4 to-cyber-blue/6">
        <div className="h-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
          <div className="h-full overflow-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
