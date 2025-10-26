import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Plus, FolderOpen, Clock, AlertCircle, TrendingUp, TrendingDown, Activity, CheckCircle, XCircle, Calendar, Repeat, AlertTriangle, History, Award, FileText, Target, Send, Trophy, Mail, MessageSquare, XOctagon, Building2, ExternalLink } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useTRPC } from "~/trpc/react";
import { useAuthStore } from "~/stores/auth";
import { Button } from "~/components/Button";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { authToken } = useAuthStore();
  const trpc = useTRPC();
  const navigate = useNavigate();
  
  // Use existing tRPC methods
  const marketsQuery = useQuery(
    trpc.getMarkets.queryOptions()
  );
  
  const subscriptionQuery = useQuery(
    trpc.getUserSubscription.queryOptions({ token: authToken || "" })
  );
  
  const creditBalanceQuery = useQuery(
    trpc.getCreditBalance.queryOptions({ token: authToken || "" })
  );

  if (!authToken) {
    navigate({ to: "/login" });
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Blue Ocean Explorer</h1>
              <p className="text-gray-600 mt-1">Discover new market opportunities and create value innovation</p>
            </div>
            <div className="flex space-x-4">
              <Button
                onClick={() => navigate({ to: "/marketplace" })}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Explore Marketplace
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Markets</p>
                <p className="text-2xl font-bold text-gray-900">
                  {marketsQuery.data?.length || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Trophy className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Credits</p>
                <p className="text-2xl font-bold text-gray-900">
                  {creditBalanceQuery.data?.balance || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Subscription</p>
                <p className="text-2xl font-bold text-gray-900">
                  {subscriptionQuery.data?.tier?.name || "Free"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Opportunities</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button
                onClick={() => navigate({ to: "/marketplace" })}
                className="w-full justify-start"
                variant="outline"
              >
                <Building2 className="h-4 w-4 mr-3" />
                Explore Markets
              </Button>
              <Button
                onClick={() => navigate({ to: "/strategy" })}
                className="w-full justify-start"
                variant="outline"
              >
                <Target className="h-4 w-4 mr-3" />
                Strategy Sessions
              </Button>
              <Button
                onClick={() => navigate({ to: "/boards" })}
                className="w-full justify-start"
                variant="outline"
              >
                <FolderOpen className="h-4 w-4 mr-3" />
                My Boards
              </Button>
              <Button
                onClick={() => navigate({ to: "/radars" })}
                className="w-full justify-start"
                variant="outline"
              >
                <Activity className="h-4 w-4 mr-3" />
                Trend Radars
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                No recent activity
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 ml-3">Market Discovery</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Discover untapped market opportunities and identify new customer segments.
            </p>
            <Button
              onClick={() => navigate({ to: "/marketplace" })}
              className="w-full"
            >
              Explore Markets
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 ml-3">Strategy Planning</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Create strategic plans and analyze market trends with AI-powered insights.
            </p>
            <Button
              onClick={() => navigate({ to: "/strategy" })}
              className="w-full"
            >
              Start Planning
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Activity className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 ml-3">Trend Analysis</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Track industry trends and identify emerging opportunities in real-time.
            </p>
            <Button
              onClick={() => navigate({ to: "/radars" })}
              className="w-full"
            >
              View Trends
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
