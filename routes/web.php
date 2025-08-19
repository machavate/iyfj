<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\PromotionController;

Route::get('/register', function () {
    return redirect()->route('login');
});

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', fn() => Inertia::render('Dashboard'))->name('dashboard');
    Route::get('/portfolio', [PortfolioController::class, 'index'])->name('portfolio.index');
    Route::get('/portfolio/create', [PortfolioController::class, 'create'])->name('portfolio.create');
    Route::post('/portfolio', [PortfolioController::class, 'store'])->name('portfolio.store');
    Route::get('/portfolio/{portfolio}/edit', [PortfolioController::class, 'edit'])->name('portfolio.edit');
    Route::put('/portfolio/{portfolio}', [PortfolioController::class, 'update'])->name('portfolio.update');
    Route::delete('/portfolio/{portfolio}', [PortfolioController::class, 'destroy'])->name('portfolio.destroy');
    Route::get('/promotion', [PromotionController::class, 'index'])->name('promotion.index');
    Route::get('/promotion/create', [PromotionController::class, 'create'])->name('promotion.create');
    Route::post('/promotion', [PromotionController::class, 'store'])->name('promotion.store');
    Route::get('/promotion/{promotion}/edit', [PromotionController::class, 'edit'])->name('promotion.edit');
    Route::put('/promotion/{promotion}', [PromotionController::class, 'update'])->name('promotion.update');
    Route::delete('/promotion/{promotion}', [PromotionController::class, 'destroy'])->name('promotion.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
