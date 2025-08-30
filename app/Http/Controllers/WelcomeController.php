<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use App\Models\Promotion;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage; // Add this import

class WelcomeController extends Controller
{
    public function index()
    {
        return Inertia::render('Welcome', [
            'portfolio' => Portfolio::all()->map(function ($portfolio) {
                return [
                    'id' => $portfolio->id,
                    'title' => $portfolio->title,
                    'description' => $portfolio->description,
                    'image_url' => $portfolio->media ? Storage::url($portfolio->media) : null,
                ];
            }),
            'promotions' => Promotion::all()->map(function ($promotion) {
                return [
                    'id' => $promotion->id,
                    'title' => $promotion->title,
                    'description' => $promotion->description,
                    'price' => $promotion->price,
                    'image_url' => $promotion->image ? Storage::url($promotion->image) : null,
                ];
            }),
        ]);
    }
}