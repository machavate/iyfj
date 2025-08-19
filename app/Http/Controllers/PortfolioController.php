<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class PortfolioController extends Controller
{
    public function index()
    {
        return Inertia::render('Portfolio/Index', [
            'portfolios' => Portfolio::all(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Portfolio/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'media' => 'nullable|file|mimes:jpg,png,mp4|max:10240',
        ]);

        $data = $request->all();
        if ($request->hasFile('media')) {
            $data['media'] = $request->file('media')->store('portfolio', 'public');
        }

        Portfolio::create($data);
        return redirect()->route('portfolio.index');
    }

    public function edit(Portfolio $portfolio)
    {
        return Inertia::render('Portfolio/Edit', [
            'portfolio' => $portfolio,
        ]);
    }

    public function update(Request $request, Portfolio $portfolio)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'media' => 'nullable|file|mimes:jpg,png,mp4|max:10240',
        ]);

        $data = $request->all();
        if ($request->hasFile('media')) {
            if ($portfolio->media) {
                Storage::disk('public')->delete($portfolio->media);
            }
            $data['media'] = $request->file('media')->store('portfolio', 'public');
        }

        $portfolio->update($data);
        return redirect()->route('portfolio.index');
    }

    public function destroy(Portfolio $portfolio)
    {
        if ($portfolio->media) {
            Storage::disk('public')->delete($portfolio->media);
        }
        $portfolio->delete();
        return redirect()->route('portfolio.index');
    }
}