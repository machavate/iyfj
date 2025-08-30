<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use App\Models\Promotion;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $portfolios = Portfolio::all();
        $portfolioCount = $portfolios->count();
        $recentPortfolios = $portfolios->take(5)->map(function ($portfolio) {
            return [
                'id' => $portfolio->id,
                'title' => $portfolio->title,
                'media' => $portfolio->media ? Storage::url($portfolio->media) : null,
                'description' => $portfolio->description,
                'created_at' => $portfolio->created_at->format('Y-m-d'),
            ];
        });

        $promotions = Promotion::all();
        $promotionCount = $promotions->count();
        $averagePromotionPrice = $promotions->avg('price') ?? 0;
        $recentPromotions = $promotions->take(5)->map(function ($promotion) {
            return [
                'id' => $promotion->id,
                'title' => $promotion->title,
                'image' => $promotion->image ? Storage::url($promotion->image) : null,
                'description' => $promotion->description,
                'price' => $promotion->price,
                'created_at' => $promotion->created_at->format('Y-m-d'),
            ];
        });

        // Chart data (e.g., portfolios and promotions created per month)
        $portfolioByMonth = Portfolio::selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, COUNT(*) as count')
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->pluck('count', 'month')
            ->toArray();

        $promotionsByMonth = Promotion::selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, COUNT(*) as count')
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->pluck('count', 'month')
            ->toArray();

        return Inertia::render('Dashboard', [
            'portfolioCount' => $portfolioCount,
            'recentPortfolios' => $recentPortfolios,
            'promotionCount' => $promotionCount,
            'averagePromotionPrice' => $averagePromotionPrice,
            'recentPromotions' => $recentPromotions,
            'portfolioChartData' => $portfolioByMonth,
            'promotionsChartData' => $promotionsByMonth,
        ]);
    }
}