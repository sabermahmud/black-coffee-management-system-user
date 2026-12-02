import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Users,
  UserRound,
  UserCheck,
  Mail,
} from "lucide-react";

import Link from "next/link";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { userDataType } from "../page";

interface UserDataTypes {
  userData?: userDataType[];
}

export default function AdminDashboard({ userData = [] }: UserDataTypes) {
  const users = userData;

  const verifiedUsers = users.filter((user) => user.emailVerified).length;

  const unverifiedUsers = users.length - verifiedUsers;

  return (
    <main className="min-h-screen bg-[#F7F5F1] p-4 sm:p-6 lg:p-8">
      {/* Header */}

      <div className="mb-8">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#77736E]">
          <span>Black Coffee</span>
          <ChevronRight size={13} />
          <span className="font-semibold text-[#79543A]">Dashboard</span>
        </div>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E7E2DC] bg-white px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#228B55]" />
              <span className="text-[11px] font-semibold tracking-wide text-[#79543A]">
                MANAGEMENT OVERVIEW
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#77736E]">
              Welcome back! Manage your team and keep your store operations
              running smoothly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/orders"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E2DC] bg-white px-4 py-3 text-sm font-semibold text-[#292929] transition hover:border-[#79543A] hover:text-[#79543A]"
            >
              <ShoppingBag size={17} />
              Orders
            </Link>

            <Link
              href="/admin/inventory/add-product"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#79543A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#62432F]"
            >
              <Plus size={18} />
              Add Product
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Team Members */}

      <Card className="gap-0 overflow-hidden border-[#E7E2DC] bg-white py-0 shadow-none">
        <CardHeader className="border-b border-[#E7E2DC] px-5 py-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-[#E7DCD1] p-2">
                  <Users size={18} className="text-[#79543A]" />
                </div>

                <CardTitle className="text-lg font-bold text-[#111111]">
                  Team Members
                </CardTitle>
              </div>

              <CardDescription className="mt-2">
                Manage registered users and their account permissions.
              </CardDescription>
            </div>

            <Badge
              variant="outline"
              className="w-fit rounded-full border-[#E7E2DC] bg-[#F7F5F1] px-3 py-1.5 text-xs font-semibold text-[#79543A]"
            >
              {users.length} Members
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 p-4 sm:p-5">
          {users.length > 0 ? (
            users.map((user) => (
              <div
                key={user._id}
                className="group rounded-xl border border-[#E7E2DC] bg-white p-4 transition-all duration-200 hover:border-[#B58A68] hover:bg-[#F7F5F1]/40"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  {/* User Information */}

                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#E7E2DC] bg-[#E7DCD1]">
                      {user.image ? (
                        <Image
                          src={user.image}
                          unoptimized
                          alt={user.name || "User"}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg font-bold text-[#79543A]">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#111111]">
                        {user.name || "Unnamed User"}
                      </h3>

                      <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-[#77736E]">
                        <Mail size={12} className="shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={
                            user.emailVerified
                              ? "border-[#228B55]/20 bg-[#228B55]/10 text-[#228B55]"
                              : "border-[#DC4444]/20 bg-[#DC4444]/10 text-[#DC4444]"
                          }
                        >
                          {user.emailVerified ? (
                            <>
                              <UserCheck size={11} className="mr-1" />
                              Verified
                            </>
                          ) : (
                            <>
                              <Clock size={11} className="mr-1" />
                              Unverified
                            </>
                          )}
                        </Badge>

                        <span className="text-[11px] text-[#77736E]">
                          Joined{" "}
                          {new Date(user.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* User Actions */}

                  <div className="grid grid-cols-2 gap-2 lg:flex lg:shrink-0">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E7E2DC] bg-white px-3 py-2.5 text-xs font-semibold text-[#79543A] transition hover:border-[#79543A] hover:bg-[#79543A] hover:text-white"
                    >
                      <ShieldCheck size={14} />
                      Make Admin
                    </button>

                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E7E2DC] bg-white px-3 py-2.5 text-xs font-semibold text-[#79543A] transition hover:border-[#79543A] hover:bg-[#79543A] hover:text-white"
                    >
                      <UserRound size={14} />
                      Make Branch Manager
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E7E2DC] bg-[#F7F5F1]/50 px-4 py-16 text-center">
              <div className="mb-4 rounded-2xl bg-[#E7DCD1] p-4">
                <Users size={28} className="text-[#79543A]" />
              </div>

              <h3 className="text-base font-bold text-[#111111]">
                No team members yet
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-6 text-[#77736E]">
                Registered users will appear here when they create an account.
              </p>
            </div>
          )}
        </CardContent>

        {/* Footer */}

        {users.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#E7E2DC] bg-[#F7F5F1]/50 px-5 py-4 sm:px-6">
            <p className="text-xs text-[#77736E]">
              Showing {users.length} registered members
            </p>

            <span className="flex items-center gap-1 text-xs font-medium text-[#79543A]">
              Account Management
              <ArrowUpRight size={13} />
            </span>
          </div>
        )}
      </Card>
    </main>
  );
}
