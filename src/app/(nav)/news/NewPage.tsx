"use client"

import { useEffect, useState, useMemo } from "react"
import { Search, Calendar, ExternalLink, ChevronLeft, ChevronRight, Filter, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { type Article, mockArticles } from "./data"

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"date" | "title">("date")
  const [error, setError] = useState<string | null>(null)
  const articlesPerPage = 6

  // Filter and sort articles
  const filteredAndSortedArticles = useMemo(() => {
    let filtered = articles.filter((article, index, self) => index === self.findIndex((a) => a.id === article.id))

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (article.description && article.description.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === "date") {
        const dateA = new Date(a.pubDate || 0).getTime()
        const dateB = new Date(b.pubDate || 0).getTime()
        return dateB - dateA // Most recent first
      } else {
        return a.title.localeCompare(b.title)
      }
    })

    return filtered
  }, [articles, searchTerm, sortBy])

  // Calculate pagination
  const totalPages = Math.ceil(filteredAndSortedArticles.length / articlesPerPage)
  const startIndex = (currentPage - 1) * articlesPerPage
  const endIndex = startIndex + articlesPerPage
  const currentArticles = filteredAndSortedArticles.slice(startIndex, endIndex)

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, sortBy])

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setArticles(mockArticles)
        setLoading(false)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (_err) {
        setError("Failed to load articles")
        setLoading(false)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  // Generate pagination numbers with ellipsis
  const getPaginationNumbers = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...")
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages)
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "Unknown date"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (error) {
    return (
      <div className="bg-gradient-to-br from-slate-50 via-white to-red-50 min-h-screen">
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
          <div className="text-center py-12 bg-white rounded-3xl shadow-xl border border-red-100">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="w-8 h-8 text-red-600" />
            </div>
            <p className="text-red-600 mb-6 text-lg">{error}</p>
            <Button onClick={() => window.location.reload()} className="bg-red-600 hover:bg-red-700">
              Try Again
            </Button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-green-50 min-h-screen">
      {/* Enhanced Hero Section */}
      <div className="relative py-16 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5 rounded-3xl"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4 mr-2" />
            Stay Updated with Latest Environmental News
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Latest
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> News</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover the latest environmental news, sustainability insights, and green technology updates from around the world.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pb-16">
        {/* Enhanced Search and Filter Controls */}
        <div className="mb-10">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200/60 p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search articles by title or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 border-slate-200 focus:border-green-400 focus:ring-green-400/20 text-base"
                />
              </div>
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-slate-500" />
                <Select value={sortBy} onValueChange={(value: "date" | "title") => setSortBy(value)}>
                  <SelectTrigger className="w-full lg:w-48 h-12 border-slate-200">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Most Recent</SelectItem>
                    <SelectItem value="title">Title A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="overflow-hidden border-slate-200/60 shadow-lg">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row lg:h-64">
                    <Skeleton className="w-full lg:w-96 h-64 lg:h-full" />
                    <div className="flex-1 p-8 space-y-4">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-8 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-6 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredAndSortedArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-lg border border-slate-200/60">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {searchTerm ? "No articles found" : "No news articles available"}
            </h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              {searchTerm ? `No articles found for "${searchTerm}". Try adjusting your search terms.` : "Check back later for the latest environmental news and updates."}
            </p>
            {searchTerm && (
              <Button variant="outline" onClick={() => setSearchTerm("")} className="border-green-200 text-green-700 hover:bg-green-50">
                Clear Search
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Results Summary */}
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-slate-600 font-medium">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredAndSortedArticles.length)} of{" "}
                  {filteredAndSortedArticles.length} articles
                </p>
              </div>
              {searchTerm && (
                <Badge variant="secondary" className="bg-green-100 text-green-700 px-3 py-1">
                  Filtered by: &quot;{searchTerm}&quot;
                </Badge>
              )}
            </div>

            {/* Enhanced Article Cards */}
            <div className="space-y-8 mb-12">
              {currentArticles.map((article) => {
                return (
                  <Card key={article.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-slate-200/60 bg-white">
                    <CardContent className="p-0">
                      <a href={article.link} target="_blank" rel="noopener noreferrer" className="block">
                        <div className="flex flex-col lg:flex-row lg:h-64">
                          {/* Enhanced Image Section */}
                          <div className="w-full lg:w-96 h-64 lg:h-full flex-shrink-0 overflow-hidden relative">
                            {article.image_url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={article.image_url || "/placeholder.svg"}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.style.display = "none"
                                  target.nextElementSibling?.classList.remove("hidden")
                                } } />
                            ) : null}
                            <div
                              className={`bg-gradient-to-br from-slate-100 to-slate-200 w-full h-full flex items-center justify-center text-slate-400 ${article.image_url ? "hidden" : ""}`}
                            >
                              <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-3 bg-slate-300 rounded-2xl flex items-center justify-center">
                                  <ExternalLink className="w-8 h-8" />
                                </div>
                                <p className="font-medium">No Image Available</p>
                              </div>
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>

                          {/* Enhanced Content Section */}
                          <div className="flex-1 p-8 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-3 mb-4">
                                <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                                  <Calendar className="w-3 h-3 text-green-600" />
                                  <p className="text-xs text-green-700 font-semibold uppercase tracking-wider">
                                    {formatDate(article.pubDate)}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                                  <Clock className="w-3 h-3 text-blue-600" />
                                  <p className="text-xs text-blue-700 font-semibold">
                                    {Math.ceil(Math.random() * 8 + 2)} min read
                                  </p>
                                </div>
                              </div>

                              <h2 className="text-2xl font-bold mb-4 group-hover:text-green-600 transition-colors leading-tight line-clamp-2">
                                {article.title}
                              </h2>

                              <p className="text-slate-600 leading-relaxed line-clamp-3 text-base">
                                {article.description || "No description available"}
                              </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 text-green-600 font-semibold group-hover:text-green-700 transition-colors">
                                Read full article
                                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Enhanced Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center">
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200/60 p-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="flex items-center gap-2 border-slate-200 hover:bg-green-50 hover:border-green-200"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>

                    <div className="flex items-center gap-1 mx-2">
                      {getPaginationNumbers().map((page, index) => (
                        <div key={index}>
                          {page === "..." ? (
                            <span className="px-3 py-2 text-slate-500">...</span>
                          ) : (
                            <Button
                              variant={currentPage === page ? "default" : "outline"}
                              size="sm"
                              onClick={() => setCurrentPage(page as number)}
                              className={`w-10 h-10 p-0 ${
                                currentPage === page 
                                  ? "bg-green-600 hover:bg-green-700" 
                                  : "border-slate-200 hover:bg-green-50 hover:border-green-200"
                              }`}
                            >
                              {page}
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-2 border-slate-200 hover:bg-green-50 hover:border-green-200"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
