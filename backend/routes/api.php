<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DishController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::get('/dashboard/stats', function () {
        return response()->json([
            'categories_count' => \App\Models\Category::count(),
            'users_count' => \App\Models\User::count(),
            'dishes_count' => \App\Models\Dish::count(),
        ]);
    });

    Route::apiResource('categories', CategoryController::class);
    Route::apiResource('dishes', DishController::class);
});
