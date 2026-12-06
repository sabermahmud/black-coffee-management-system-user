"use client";

import {
  Building2,
  ChevronDown,
  Coffee,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { signOut, useSession } from "@/lib/auth-client";

const navLinks = [
  { name: "Admin", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/orders", icon: ShoppingBag },
  { name: "Products", href: "/products", icon: Package },
  { name: "Branches", href: "/branches", icon: Building2 },
];




export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();

  const router = useRouter();
  const pathname = usePathname();

  const user = session?.user;

  const userName = user?.name || "User";
  const userEmail = user?.email || "";
  const userImage = user?.image;

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const closeMenu = () => setIsMenuOpen(false);
  const closeProfile = () => setIsProfileOpen(false);

  // Close desktop profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        closeProfile();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close menus when route changes
  useEffect(() => {
    closeProfile();
    closeMenu();
  }, [pathname]);

  // Sign Out
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      await signOut();

      closeProfile();
      closeMenu();

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  // Reusable Avatar
  const Avatar = ({ size = "normal" }: { size?: "normal" | "large" }) => {
    const sizeClass =
      size === "large" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs";

    return userImage ? (
      <img
        src={userImage}
        alt={`${userName}'s profile`}
        className={`${sizeClass} shrink-0 rounded-full border border-[#E7E2DC] object-cover`}
      />
    ) : (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-[#79543A] font-bold text-white`}
      >
        {initials || "U"}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E7E2DC] bg-white/95 shadow-[0_2px_15px_rgba(0,0,0,0.03)] backdrop-blur-xl">
      {/* Navbar */}
      <nav className="relative mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex flex-1 items-center gap-5">
          {/* Hamburger - Mobile & Tablet */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#111111] transition hover:bg-[#F7F5F1] active:scale-95 lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;

              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-[#F7F5F1] text-[#79543A]"
                      : "text-[#77736E] hover:bg-[#F7F5F1] hover:text-[#79543A]"
                  }`}
                >
                  <Icon size={17} />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Center Logo - Always Centered */}
        <Link
          href="/"
          onClick={closeMenu}
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          aria-label="Black Coffee Home"
        >
          <Image
            src="/logo.png"
            alt="Black Coffee Logo"
            width={150}
            height={60}
            priority
            className="h-12 w-auto object-contain sm:h-16"
            sizes="150px"
          />
        </Link>

        {/* Right Section - Desktop Only */}
        <div className="hidden flex-1 items-center justify-end gap-3 lg:flex">
          {user ? (
            <div ref={profileRef} className="relative">
              {/* Profile Trigger */}
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                aria-expanded={isProfileOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-3 rounded-xl border p-1.5 pr-3 transition-all ${
                  isProfileOpen
                    ? "border-[#C8B5A5] bg-[#F7F5F1]"
                    : "border-[#E7E2DC] bg-[#FDFCFB] hover:border-[#C8B5A5] hover:bg-[#F7F5F1]"
                }`}
              >
                <Avatar />

                <div className="min-w-0 text-left">
                  <p className="max-w-28 truncate text-sm font-semibold text-[#292929]">
                    {userName}
                  </p>

                  <p className="text-[11px] text-[#999083]">My Account</p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-[#999083] transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Desktop Profile Dropdown */}
              {isProfileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+12px)] z-[60] w-[280px] overflow-hidden rounded-2xl border border-[#E7E2DC] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.12)] animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {/* User Information */}
                  <div className="border-b border-[#E7E2DC] bg-[#FDFCFB] p-4">
                    <div className="flex items-center gap-3">
                      <Avatar size="large" />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#292929]">
                          {userName}
                        </p>

                        <p className="truncate text-xs text-[#999083]">
                          {userEmail}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Profile Link */}
                  <div className="p-2">
                    <Link
                      href="/profile"
                      role="menuitem"
                      onClick={closeProfile}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#55514D] transition hover:bg-[#F7F5F1] hover:text-[#79543A]"
                    >
                      <UserRound size={18} className="text-[#A49A8C]" />
                      My Profile
                    </Link>
                  </div>

                  {/* Sign Out */}
                  <div className="border-t border-[#E7E2DC] p-2">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <LogOut size={18} />

                      {isSigningOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl border border-[#E7E2DC] px-4 py-2.5 text-sm font-semibold text-[#111111] transition hover:border-[#79543A] hover:bg-[#F7F5F1] hover:text-[#79543A]"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#79543A] active:scale-95"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Mobile & Tablet Hamburger Dropdown */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E7E2DC] bg-white/95 px-4 py-5 shadow-xl backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-2">
            {/* User Information */}
            {user && (
              <div className="mb-4 flex items-center gap-3 rounded-2xl bg-[#F7F5F1] p-4">
                <Avatar size="large" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#292929]">
                    {userName}
                  </p>

                  <p className="truncate text-xs text-[#999083]">{userEmail}</p>
                </div>
              </div>
            )}

            {/* Navigation Links */}
            {navLinks.map((link) => {
              const Icon = link.icon;

              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#F7F5F1] text-[#79543A]"
                      : "text-[#77736E] hover:bg-[#F7F5F1] hover:text-[#79543A]"
                  }`}
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile Authentication */}
            <div className="mt-4 space-y-2 border-t border-[#E7E2DC] pt-4">
              {user ? (
                <>
                  {/* My Profile */}
                  <Link
                    href="/profile"
                    onClick={closeMenu}
                    className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#55514D] transition hover:bg-[#F7F5F1] hover:text-[#79543A]"
                  >
                    <UserRound size={18} />
                    My Profile
                  </Link>

                  {/* Sign Out */}
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <LogOut size={17} />

                    {isSigningOut ? "Signing out..." : "Sign Out"}
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="rounded-xl border border-[#E7E2DC] px-4 py-3 text-center text-sm font-semibold text-[#111111] transition hover:border-[#79543A] hover:text-[#79543A]"
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="rounded-xl bg-[#111111] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#79543A]"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-center gap-2 pt-4 text-xs text-[#A49A8C]">
              <Coffee size={14} />
              <span>Black Coffee Management System</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
