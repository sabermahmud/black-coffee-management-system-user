"use client";

import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  Plus,
  ShoppingBag,
  Users,
  UserRound,
  UserCheck,
  Mail,
  Check,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { userDataType } from "../page";

interface UserDataTypes {
  userData?: userDataType[];
  onAssignRole?: (userId: string, role: string) => void | Promise<void>;
}

const roles = ["Owner", "Manager", "Admin", "Branch-Manager"];

export default function AdminDashboard({
  userData = [],
  onAssignRole,
}: UserDataTypes) {
  const [selectedRoles, setSelectedRoles] = useState<Record<string, string>>(
    {},
  );

  const [assigningUser, setAssigningUser] = useState<string | null>(null);

  const users = userData;

  const verifiedUsers = users.filter((user) => user.emailVerified).length;

  const unverifiedUsers = users.length - verifiedUsers;

  const handleRoleChange = (userId: string, role: string) => {
    setSelectedRoles((prev) => ({
      ...prev,
      [userId]: role,
    }));
  };

  const handleAssignRole = async (userId: string) => {
    const selectedRole = selectedRoles[userId];

    if (!selectedRole || !onAssignRole || assigningUser) return;

    try {
      setAssigningUser(userId);

      await onAssignRole(userId, selectedRole);

      setSelectedRoles((prev) => {
        const updated = { ...prev };
        delete updated[userId];
        return updated;
      });
    } catch (error) {
      console.error("Role assignment failed:", error);
    } finally {
      setAssigningUser(null);
    }
  };

  const formatDate = (date: Date | string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Unknown";
    }

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-[#F7F5F1] p-4 sm:p-6 lg:p-8">
      {/* Dashboard Header */}
      <div className="mb-8">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#77736E]">
          <span>Black Coffee</span>
          <ChevronRight size={13} />
          <span className="font-semibold text-[#79543A]">Dashboard</span>
        </div>

        {/* Heading & Actions */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E7E2DC] bg-white px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#228B55]" />

              <span className="text-[11px] font-semibold tracking-wide text-[#79543A]">
                MANAGEMENT OVERVIEW
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#77736E]">
              Manage your store operations and team members.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex">
            <Link
              href="/admin/orders"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E2DC] bg-white px-4 py-3 text-sm font-semibold text-[#292929] transition hover:border-[#79543A] hover:text-[#79543A]"
            >
              <ShoppingBag size={17} />
              Orders
            </Link>

            <Link
              href="/admin/inventory/add-product"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#79543A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#62432F] active:scale-[0.98]"
            >
              <Plus size={18} />
              Add Product
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Team Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Total Members */}
        <div className="flex items-center gap-4 rounded-2xl border border-[#E7E2DC] bg-white p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7DCD1]">
            <Users size={21} className="text-[#79543A]" />
          </div>

          <div>
            <p className="text-xs font-medium text-[#77736E]">Total Members</p>

            <p className="mt-1 text-2xl font-bold text-[#111111]">
              {users.length.toString().padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Verified */}
        <div className="flex items-center gap-4 rounded-2xl border border-[#E7E2DC] bg-white p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#228B55]/10">
            <UserCheck size={21} className="text-[#228B55]" />
          </div>

          <div>
            <p className="text-xs font-medium text-[#77736E]">
              Verified Accounts
            </p>

            <p className="mt-1 text-2xl font-bold text-[#111111]">
              {verifiedUsers.toString().padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Unverified */}
        <div className="flex items-center gap-4 rounded-2xl border border-[#E7E2DC] bg-white p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DC4444]/10">
            <Clock size={21} className="text-[#DC4444]" />
          </div>

          <div>
            <p className="text-xs font-medium text-[#77736E]">
              Unverified Accounts
            </p>

            <p className="mt-1 text-2xl font-bold text-[#111111]">
              {unverifiedUsers.toString().padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <Card className="gap-0 overflow-hidden rounded-2xl border-[#E7E2DC] bg-white py-0 shadow-none">
        {/* Card Header */}
        <CardHeader className="border-b border-[#E7E2DC] px-4 py-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#E7DCD1] p-2.5">
                  <Users size={19} className="text-[#79543A]" />
                </div>

                <div>
                  <CardTitle className="text-lg font-bold text-[#111111]">
                    Team Members
                  </CardTitle>

                  <CardDescription className="mt-1 text-xs">
                    Manage registered users and account permissions.
                  </CardDescription>
                </div>
              </div>
            </div>

            <Badge
              variant="outline"
              className="w-fit rounded-full border-[#E7E2DC] bg-[#F7F5F1] px-3 py-1.5 text-xs font-semibold text-[#79543A]"
            >
              {users.length} Members
            </Badge>
          </div>
        </CardHeader>

        {/* Members List */}
        <CardContent className="space-y-3 p-3 sm:p-5">
          {users.length > 0 ? (
            users.map((user) => {
              const selectedRole = selectedRoles[user._id];

              const isAssigning = assigningUser === user._id;

              return (
                <div
                  key={user._id}
                  className="group rounded-xl border border-[#E7E2DC] bg-white p-3 transition-all duration-200 hover:border-[#C8B5A5] sm:p-4"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    {/* User Information */}
                    <div className="flex min-w-0 items-start gap-3">
                      {/* Avatar */}
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#E7E2DC] bg-[#E7DCD1] sm:h-14 sm:w-14">
                        {user.image ? (
                          <Image
                            src={user.image}
                            unoptimized
                            alt={user.name || "User"}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-lg font-bold text-[#79543A]">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="min-w-0 flex-1 pt-0.5">
                        <h3 className="truncate text-sm font-bold text-[#111111] sm:text-base">
                          {user.name || "Unnamed User"}
                        </h3>

                        <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-[#77736E]">
                          <Mail size={12} className="shrink-0" />

                          <span className="truncate">{user.email}</span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          {/* Verification Status */}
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
                            Joined {formatDate(user.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* User Actions */}
                    <div className="flex w-full flex-col gap-2 border-t border-[#E7E2DC] pt-3 sm:flex-row sm:items-center lg:w-auto lg:shrink-0 lg:border-0 lg:pt-0">
                      {/* Role Select */}
                      <div className="relative w-full sm:min-w-[165px] lg:w-[175px]">
                        <ShieldCheck
                          size={15}
                          className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#79543A]"
                        />

                        <select
                          value={selectedRole || ""}
                          onChange={(e) =>
                            handleRoleChange(user._id, e.target.value)
                          }
                          disabled={isAssigning}
                          aria-label={`Select role for ${user.name || "user"}`}
                          className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[#E7E2DC] bg-[#FDFCFB] pl-9 pr-9 text-xs font-semibold text-[#79543A] outline-none transition hover:border-[#C8B5A5] focus:border-[#79543A] focus:ring-2 focus:ring-[#79543A]/10 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <option value="" disabled>
                            Select Role
                          </option>

                          {roles.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#999083]"
                        />
                      </div>

                      {/* Assign Role */}
                      <button
                        type="button"
                        onClick={() => handleAssignRole(user._id)}
                        
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#79543A] px-4 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#62432F] active:scale-[0.98] sm:w-auto"
                      >
                        {isAssigning ? (
                          <>
                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            Assigning...
                          </>
                        ) : (
                          <>
                            <Check size={15} />
                            Assign Role
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            /* Empty State */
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
          <div className="flex flex-col gap-2 border-t border-[#E7E2DC] bg-[#F7F5F1]/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
